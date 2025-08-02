import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { firestore, storage } from '../../config/firebase';

// Async thunks
export const fetchFeedTweets = createAsyncThunk(
  'tweets/fetchFeedTweets',
  async ({ userId, following = [] }, { rejectWithValue }) => {
    try {
      // Get tweets from followed users and some popular tweets
      const followingIds = [...following, userId]; // Include user's own tweets
      
      let query = firestore()
        .collection('tweets')
        .where('userId', 'in', followingIds.length > 10 ? followingIds.slice(0, 10) : followingIds)
        .orderBy('createdAt', 'desc')
        .limit(20);

      const snapshot = await query.get();
      const tweets = [];

      for (const doc of snapshot.docs) {
        const tweetData = { id: doc.id, ...doc.data() };
        
        // Fetch user data for each tweet
        const userDoc = await firestore().collection('users').doc(tweetData.userId).get();
        if (userDoc.exists) {
          tweetData.user = userDoc.data();
        }
        
        tweets.push(tweetData);
      }

      return tweets;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createTweet = createAsyncThunk(
  'tweets/createTweet',
  async ({ text, media = [], replyTo = null, threadId = null }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.uid;
      
      // Upload media files if any
      const mediaUrls = [];
      if (media.length > 0) {
        for (const mediaFile of media) {
          const mediaRef = storage().ref(`tweets/${Date.now()}_${mediaFile.fileName}`);
          await mediaRef.putFile(mediaFile.uri);
          const downloadURL = await mediaRef.getDownloadURL();
          mediaUrls.push(downloadURL);
        }
      }

      // Create tweet document
      const tweetData = {
        userId,
        text,
        media: mediaUrls,
        likes: [],
        retweets: [],
        replyTo,
        threadId: threadId || null,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      };

      const docRef = await firestore().collection('tweets').add(tweetData);
      const newTweet = { id: docRef.id, ...tweetData, user: auth.user };

      return newTweet;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const likeTweet = createAsyncThunk(
  'tweets/likeTweet',
  async ({ tweetId, userId }, { rejectWithValue }) => {
    try {
      const tweetRef = firestore().collection('tweets').doc(tweetId);
      const tweetDoc = await tweetRef.get();
      
      if (!tweetDoc.exists) {
        throw new Error('Tweet not found');
      }

      const tweetData = tweetDoc.data();
      const isLiked = tweetData.likes.includes(userId);
      
      if (isLiked) {
        await tweetRef.update({
          likes: firestore.FieldValue.arrayRemove(userId),
        });
      } else {
        await tweetRef.update({
          likes: firestore.FieldValue.arrayUnion(userId),
        });
      }

      return { tweetId, userId, isLiked: !isLiked };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const retweetTweet = createAsyncThunk(
  'tweets/retweetTweet',
  async ({ tweetId, userId }, { rejectWithValue }) => {
    try {
      const tweetRef = firestore().collection('tweets').doc(tweetId);
      const tweetDoc = await tweetRef.get();
      
      if (!tweetDoc.exists) {
        throw new Error('Tweet not found');
      }

      const tweetData = tweetDoc.data();
      const isRetweeted = tweetData.retweets.includes(userId);
      
      if (isRetweeted) {
        await tweetRef.update({
          retweets: firestore.FieldValue.arrayRemove(userId),
        });
      } else {
        await tweetRef.update({
          retweets: firestore.FieldValue.arrayUnion(userId),
        });
      }

      return { tweetId, userId, isRetweeted: !isRetweeted };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addComment = createAsyncThunk(
  'tweets/addComment',
  async ({ tweetId, text, userId }, { rejectWithValue }) => {
    try {
      const commentData = {
        userId,
        text,
        likes: [],
        createdAt: firestore.FieldValue.serverTimestamp(),
      };

      const docRef = await firestore()
        .collection('tweets')
        .doc(tweetId)
        .collection('comments')
        .add(commentData);

      return { id: docRef.id, ...commentData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchTweetComments = createAsyncThunk(
  'tweets/fetchTweetComments',
  async ({ tweetId }, { rejectWithValue }) => {
    try {
      const snapshot = await firestore()
        .collection('tweets')
        .doc(tweetId)
        .collection('comments')
        .orderBy('createdAt', 'desc')
        .limit(50)
        .get();

      const comments = [];

      for (const doc of snapshot.docs) {
        const commentData = { id: doc.id, ...doc.data() };
        
        // Fetch user data for each comment
        const userDoc = await firestore().collection('users').doc(commentData.userId).get();
        if (userDoc.exists) {
          commentData.user = userDoc.data();
        }
        
        comments.push(commentData);
      }

      return { tweetId, comments };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  feed: [],
  currentTweet: null,
  comments: {},
  loading: false,
  error: null,
};

const tweetsSlice = createSlice({
  name: 'tweets',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentTweet: (state, action) => {
      state.currentTweet = action.payload;
    },
    clearCurrentTweet: (state) => {
      state.currentTweet = null;
    },
    updateTweetOptimistically: (state, action) => {
      const { tweetId, updates } = action.payload;
      const tweetIndex = state.feed.findIndex(tweet => tweet.id === tweetId);
      if (tweetIndex !== -1) {
        state.feed[tweetIndex] = { ...state.feed[tweetIndex], ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Feed
      .addCase(fetchFeedTweets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeedTweets.fulfilled, (state, action) => {
        state.loading = false;
        state.feed = action.payload;
      })
      .addCase(fetchFeedTweets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Tweet
      .addCase(createTweet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTweet.fulfilled, (state, action) => {
        state.loading = false;
        state.feed.unshift(action.payload);
      })
      .addCase(createTweet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Like Tweet
      .addCase(likeTweet.fulfilled, (state, action) => {
        const { tweetId, userId, isLiked } = action.payload;
        const tweetIndex = state.feed.findIndex(tweet => tweet.id === tweetId);
        
        if (tweetIndex !== -1) {
          if (isLiked) {
            state.feed[tweetIndex].likes.push(userId);
          } else {
            state.feed[tweetIndex].likes = state.feed[tweetIndex].likes.filter(id => id !== userId);
          }
        }
      })
      // Retweet Tweet
      .addCase(retweetTweet.fulfilled, (state, action) => {
        const { tweetId, userId, isRetweeted } = action.payload;
        const tweetIndex = state.feed.findIndex(tweet => tweet.id === tweetId);
        
        if (tweetIndex !== -1) {
          if (isRetweeted) {
            state.feed[tweetIndex].retweets.push(userId);
          } else {
            state.feed[tweetIndex].retweets = state.feed[tweetIndex].retweets.filter(id => id !== userId);
          }
        }
      })
      // Add Comment
      .addCase(addComment.fulfilled, (state, action) => {
        const comment = action.payload;
        if (!state.comments[comment.tweetId]) {
          state.comments[comment.tweetId] = [];
        }
        state.comments[comment.tweetId].unshift(comment);
      })
      // Fetch Comments
      .addCase(fetchTweetComments.fulfilled, (state, action) => {
        const { tweetId, comments } = action.payload;
        state.comments[tweetId] = comments;
      });
  },
});

export const { clearError, setCurrentTweet, clearCurrentTweet, updateTweetOptimistically } = tweetsSlice.actions;
export default tweetsSlice.reducer; 