import { firestore, storage, auth } from '../config/firebase';

// User Services
export const userService = {
  // Create a new user document
  createUser: async (userData) => {
    try {
      await firestore().collection('users').doc(userData.uid).set(userData);
      return userData;
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  },

  // Get user by ID
  getUser: async (userId) => {
    try {
      const doc = await firestore().collection('users').doc(userId).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() };
      }
      throw new Error('User not found');
    } catch (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }
  },

  // Update user profile
  updateUser: async (userId, updates) => {
    try {
      await firestore().collection('users').doc(userId).update({
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error) {
      throw new Error(`Failed to update user: ${error.message}`);
    }
  },

  // Check if username is unique
  isUsernameUnique: async (username) => {
    try {
      const snapshot = await firestore()
        .collection('users')
        .where('username', '==', username)
        .get();
      return snapshot.empty;
    } catch (error) {
      throw new Error(`Failed to check username: ${error.message}`);
    }
  },

  // Follow a user
  followUser: async (followerId, followingId) => {
    try {
      const batch = firestore().batch();
      
      // Add to follower's following list
      batch.update(firestore().collection('users').doc(followerId), {
        following: firestore.FieldValue.arrayUnion(followingId),
      });
      
      // Add to following's followers list
      batch.update(firestore().collection('users').doc(followingId), {
        followers: firestore.FieldValue.arrayUnion(followerId),
      });
      
      await batch.commit();
    } catch (error) {
      throw new Error(`Failed to follow user: ${error.message}`);
    }
  },

  // Unfollow a user
  unfollowUser: async (followerId, followingId) => {
    try {
      const batch = firestore().batch();
      
      // Remove from follower's following list
      batch.update(firestore().collection('users').doc(followerId), {
        following: firestore.FieldValue.arrayRemove(followingId),
      });
      
      // Remove from following's followers list
      batch.update(firestore().collection('users').doc(followingId), {
        followers: firestore.FieldValue.arrayRemove(followerId),
      });
      
      await batch.commit();
    } catch (error) {
      throw new Error(`Failed to unfollow user: ${error.message}`);
    }
  },
};

// Tweet Services
export const tweetService = {
  // Create a new tweet
  createTweet: async (tweetData) => {
    try {
      const docRef = await firestore().collection('tweets').add({
        ...tweetData,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
      return { id: docRef.id, ...tweetData };
    } catch (error) {
      throw new Error(`Failed to create tweet: ${error.message}`);
    }
  },

  // Get tweets for feed
  getFeedTweets: async (followingIds, limit = 20) => {
    try {
      const query = firestore()
        .collection('tweets')
        .where('userId', 'in', followingIds.length > 10 ? followingIds.slice(0, 10) : followingIds)
        .orderBy('createdAt', 'desc')
        .limit(limit);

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
      throw new Error(`Failed to get feed tweets: ${error.message}`);
    }
  },

  // Get user tweets
  getUserTweets: async (userId, limit = 20) => {
    try {
      const snapshot = await firestore()
        .collection('tweets')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();

      const tweets = [];
      for (const doc of snapshot.docs) {
        const tweetData = { id: doc.id, ...doc.data() };
        
        // Fetch user data
        const userDoc = await firestore().collection('users').doc(tweetData.userId).get();
        if (userDoc.exists) {
          tweetData.user = userDoc.data();
        }
        
        tweets.push(tweetData);
      }

      return tweets;
    } catch (error) {
      throw new Error(`Failed to get user tweets: ${error.message}`);
    }
  },

  // Like/unlike a tweet
  toggleLike: async (tweetId, userId) => {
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
      throw new Error(`Failed to toggle like: ${error.message}`);
    }
  },

  // Retweet/unretweet
  toggleRetweet: async (tweetId, userId) => {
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
      throw new Error(`Failed to toggle retweet: ${error.message}`);
    }
  },
};

// Comment Services
export const commentService = {
  // Add a comment to a tweet
  addComment: async (tweetId, commentData) => {
    try {
      const docRef = await firestore()
        .collection('tweets')
        .doc(tweetId)
        .collection('comments')
        .add({
          ...commentData,
          createdAt: firestore.FieldValue.serverTimestamp(),
        });

      return { id: docRef.id, ...commentData };
    } catch (error) {
      throw new Error(`Failed to add comment: ${error.message}`);
    }
  },

  // Get comments for a tweet
  getTweetComments: async (tweetId, limit = 50) => {
    try {
      const snapshot = await firestore()
        .collection('tweets')
        .doc(tweetId)
        .collection('comments')
        .orderBy('createdAt', 'desc')
        .limit(limit)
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

      return comments;
    } catch (error) {
      throw new Error(`Failed to get comments: ${error.message}`);
    }
  },
};

// Notification Services
export const notificationService = {
  // Create a notification
  createNotification: async (notificationData) => {
    try {
      const docRef = await firestore().collection('notifications').add({
        ...notificationData,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
      return { id: docRef.id, ...notificationData };
    } catch (error) {
      throw new Error(`Failed to create notification: ${error.message}`);
    }
  },

  // Get user notifications
  getUserNotifications: async (userId, limit = 50) => {
    try {
      const snapshot = await firestore()
        .collection('notifications')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();

      const notifications = [];
      for (const doc of snapshot.docs) {
        const notificationData = { id: doc.id, ...doc.data() };
        
        // Fetch user data for the notification sender
        if (notificationData.fromUserId) {
          const userDoc = await firestore().collection('users').doc(notificationData.fromUserId).get();
          if (userDoc.exists) {
            notificationData.fromUser = userDoc.data();
          }
        }
        
        notifications.push(notificationData);
      }

      return notifications;
    } catch (error) {
      throw new Error(`Failed to get notifications: ${error.message}`);
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    try {
      await firestore()
        .collection('notifications')
        .doc(notificationId)
        .update({ read: true });
    } catch (error) {
      throw new Error(`Failed to mark notification as read: ${error.message}`);
    }
  },
};

// Storage Services
export const storageService = {
  // Upload image to Firebase Storage
  uploadImage: async (uri, path) => {
    try {
      const response = await fetch(uri);
      const blob = await response.blob();
      const ref = storage().ref(path);
      await ref.put(blob);
      return await ref.getDownloadURL();
    } catch (error) {
      throw new Error(`Failed to upload image: ${error.message}`);
    }
  },

  // Upload video to Firebase Storage
  uploadVideo: async (uri, path) => {
    try {
      const response = await fetch(uri);
      const blob = await response.blob();
      const ref = storage().ref(path);
      await ref.put(blob);
      return await ref.getDownloadURL();
    } catch (error) {
      throw new Error(`Failed to upload video: ${error.message}`);
    }
  },

  // Delete file from Firebase Storage
  deleteFile: async (path) => {
    try {
      const ref = storage().ref(path);
      await ref.delete();
    } catch (error) {
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  },
}; 