import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useAppSelector } from '../hooks/reduxHooks';
import TweetCard from '../components/TweetCard';
import UserAvatar from '../components/UserAvatar';
import LoadingSpinner from '../components/LoadingSpinner';

const ProfileScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('tweets');
  const { user } = useAppSelector(state => state.auth);
  const [userTweets, setUserTweets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadUserTweets();
    }
  }, [user]);

  const loadUserTweets = async () => {
    setLoading(true);
    // TODO: Implement loading user tweets from Firestore
    setTimeout(() => {
      setUserTweets([]);
      setLoading(false);
    }, 1000);
  };

  const handleTweetPress = (tweet) => {
    navigation.navigate('TweetDetail', { tweet });
  };

  const handleEditProfile = () => {
    // TODO: Navigate to edit profile screen
    console.log('Edit profile');
  };

  const renderTweet = ({ item }) => (
    <TweetCard
      tweet={item}
      onPress={() => handleTweetPress(item)}
      onUserPress={() => {}} // No need to navigate since we're on user's profile
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No tweets yet</Text>
      <Text style={styles.emptyStateSubtext}>
        When you tweet, they'll show up here
      </Text>
    </View>
  );

  if (!user) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.profileInfo}>
            <UserAvatar user={user} size={80} />
            <View style={styles.userDetails}>
              <Text style={styles.displayName}>
                {user.displayName || user.username}
              </Text>
              <Text style={styles.username}>@{user.username}</Text>
              {user.bio && <Text style={styles.bio}>{user.bio}</Text>}
            </View>
          </View>

          <View style={styles.stats}>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{user.following?.length || 0}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.statItem}>
              <Text style={styles.statNumber}>{user.followers?.length || 0}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userTweets.length}</Text>
              <Text style={styles.statLabel}>Tweets</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'tweets' && styles.activeTab]}
            onPress={() => setActiveTab('tweets')}
          >
            <Text style={[styles.tabText, activeTab === 'tweets' && styles.activeTabText]}>
              Tweets
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'replies' && styles.activeTab]}
            onPress={() => setActiveTab('replies')}
          >
            <Text style={[styles.tabText, activeTab === 'replies' && styles.activeTabText]}>
              Replies
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'likes' && styles.activeTab]}
            onPress={() => setActiveTab('likes')}
          >
            <Text style={[styles.tabText, activeTab === 'likes' && styles.activeTabText]}>
              Likes
            </Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <FlatList
            data={userTweets}
            renderItem={renderTweet}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={renderEmptyState}
            scrollEnabled={false}
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  profileInfo: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  userDetails: {
    flex: 1,
    marginLeft: 16,
  },
  displayName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#14171A',
  },
  username: {
    fontSize: 16,
    color: '#657786',
    marginTop: 2,
  },
  bio: {
    fontSize: 14,
    color: '#14171A',
    marginTop: 8,
    lineHeight: 20,
  },
  stats: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statItem: {
    marginRight: 24,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#14171A',
  },
  statLabel: {
    fontSize: 12,
    color: '#657786',
  },
  editButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#1DA1F2',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  editButtonText: {
    color: '#1DA1F2',
    fontSize: 14,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#1DA1F2',
  },
  tabText: {
    fontSize: 16,
    color: '#657786',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#1DA1F2',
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

export default ProfileScreen; 