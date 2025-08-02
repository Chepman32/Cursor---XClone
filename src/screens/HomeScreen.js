import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { fetchFeedTweets } from '../redux/slices/tweetsSlice';
import TweetCard from '../components/TweetCard';
import FloatingActionButton from '../components/FloatingActionButton';
import LoadingSpinner from '../components/LoadingSpinner';

const HomeScreen = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { feed, loading } = useAppSelector(state => state.tweets);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      loadFeed();
    }
  }, [user]);

  const loadFeed = async () => {
    if (!user) return;
    
    try {
      await dispatch(fetchFeedTweets({ 
        userId: user.uid, 
        following: user.following || [] 
      })).unwrap();
    } catch (error) {
      console.error('Failed to load feed:', error);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadFeed();
    setRefreshing(false);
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

  const handleNewTweet = () => {
    navigation.navigate('NewTweet');
  };

  const renderTweet = ({ item }) => (
    <TweetCard
      tweet={item}
      onPress={() => handleTweetPress(item)}
      onUserPress={() => handleUserPress(item.userId)}
    />
  );

  if (loading && feed.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={feed}
        renderItem={renderTweet}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#1DA1F2']}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
      
      <FloatingActionButton
        icon="add"
        onPress={handleNewTweet}
        style={styles.fab}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContent: {
    paddingBottom: 80, // Space for FAB
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
});

export default HomeScreen; 