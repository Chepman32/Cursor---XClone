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

const UserProfileScreen = ({ route, navigation }) => {
  const { userId } = route.params;
  const [user, setUser] = useState(null);
  const [userTweets, setUserTweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  
  const { user: currentUser } = useAppSelector(state => state.auth);

  useEffect(() => {
    if (userId) {
      loadUserProfile();
    }
  }, [userId]);

  const loadUserProfile = async () => {
    setLoading(true);
    // TODO: Implement loading user profile from Firestore
    setTimeout(() => {
      setUser({
        uid: userId,
        username: 'user' + userId.slice(-4),
        displayName: 'User ' + userId.slice(-4),
        bio: 'This is a sample bio for the user profile.',
        followers: [],
        following: [],
      });
      setUserTweets([]);
      setLoading(false);
    }, 1000);
  };

  const handleFollow = () => {
    // TODO: Implement follow/unfollow functionality
    setIsFollowing(!isFollowing);
  };

  const handleTweetPress = (tweet) => {
    navigation.navigate('TweetDetail', { tweet });
  };

  const renderTweet = ({ item }) => (
    <TweetCard
      tweet={item}
      onPress={() => handleTweetPress(item)}
      onUserPress={() => {}} // No navigation since we're on user's profile
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No tweets yet</Text>
      <Text style={styles.emptyStateSubtext}>
        When this user tweets, they'll show up here
      </Text>
    </View>
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>User not found</Text>
      </View>
    );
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
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.following?.length || 0}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.followers?.length || 0}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userTweets.length}</Text>
              <Text style={styles.statLabel}>Tweets</Text>
            </View>
          </View>

          {currentUser && currentUser.uid !== user.uid && (
            <TouchableOpacity 
              style={[styles.followButton, isFollowing && styles.followingButton]} 
              onPress={handleFollow}
            >
              <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Tweets</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={userTweets}
          renderItem={renderTweet}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmptyState}
          scrollEnabled={false}
        />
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
  followButton: {
    backgroundColor: '#1DA1F2',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  followingButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#1DA1F2',
  },
  followButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  followingButtonText: {
    color: '#1DA1F2',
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
    borderBottomWidth: 2,
    borderBottomColor: '#1DA1F2',
  },
  tabText: {
    fontSize: 16,
    color: '#1DA1F2',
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
  errorText: {
    fontSize: 16,
    color: '#657786',
    textAlign: 'center',
    marginTop: 60,
  },
});

export default UserProfileScreen; 