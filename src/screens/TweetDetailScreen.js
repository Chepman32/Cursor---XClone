import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { fetchTweetComments, addComment } from '../redux/slices/tweetsSlice';
import TweetCard from '../components/TweetCard';
import CommentCard from '../components/CommentCard';
import LoadingSpinner from '../components/LoadingSpinner';

const TweetDetailScreen = ({ route, navigation }) => {
  const { tweet } = route.params;
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { comments } = useAppSelector(state => state.tweets);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tweet) {
      loadComments();
    }
  }, [tweet]);

  const loadComments = async () => {
    setLoading(true);
    try {
      await dispatch(fetchTweetComments({ tweetId: tweet.id })).unwrap();
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTweetPress = (tweet) => {
    navigation.navigate('TweetDetail', { tweet });
  };

  const handleUserPress = (userId) => {
    if (userId === user?.uid) {
      navigation.navigate('Profile');
    } else {
      navigation.navigate('UserProfile', { userId });
    }
  };

  const handleReply = () => {
    navigation.navigate('NewTweet', { 
      replyTo: tweet.id,
      threadId: tweet.threadId || tweet.id 
    });
  };

  const renderComment = ({ item }) => (
    <CommentCard
      comment={item}
      onUserPress={() => handleUserPress(item.userId)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No replies yet</Text>
      <Text style={styles.emptyStateSubtext}>
        Be the first to reply to this tweet
      </Text>
    </View>
  );

  if (!tweet) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={comments[tweet.id] || []}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <TweetCard
              tweet={tweet}
              onPress={() => {}} // No navigation since we're already on detail
              onUserPress={() => handleUserPress(tweet.userId)}
            />
            <TouchableOpacity style={styles.replyButton} onPress={handleReply}>
              <Text style={styles.replyButtonText}>Reply</Text>
            </TouchableOpacity>
          </View>
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={loadComments}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  replyButton: {
    backgroundColor: '#1DA1F2',
    marginHorizontal: 16,
    marginVertical: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  replyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#14171A',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#657786',
    textAlign: 'center',
  },
});

export default TweetDetailScreen; 