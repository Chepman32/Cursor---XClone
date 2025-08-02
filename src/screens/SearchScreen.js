import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useAppSelector } from '../hooks/reduxHooks';
import TweetCard from '../components/TweetCard';
import UserAvatar from '../components/UserAvatar';
import LoadingSpinner from '../components/LoadingSpinner';

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('tweets'); // 'tweets' or 'users'
  
  const { user } = useAppSelector(state => state.auth);

  useEffect(() => {
    if (searchQuery.length > 2) {
      performSearch();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const performSearch = async () => {
    setLoading(true);
    // TODO: Implement actual search functionality with Firestore
    // For now, we'll show a placeholder
    setTimeout(() => {
      setSearchResults([]);
      setLoading(false);
    }, 1000);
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

  const renderTweet = ({ item }) => (
    <TweetCard
      tweet={item}
      onPress={() => handleTweetPress(item)}
      onUserPress={() => handleUserPress(item.userId)}
    />
  );

  const renderUser = ({ item }) => (
    <TouchableOpacity 
      style={styles.userItem}
      onPress={() => handleUserPress(item.uid)}
    >
      <UserAvatar user={item} size={50} />
      <View style={styles.userInfo}>
        <Text style={styles.userDisplayName}>
          {item.displayName || item.username}
        </Text>
        <Text style={styles.userUsername}>@{item.username}</Text>
        {item.bio && <Text style={styles.userBio}>{item.bio}</Text>}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>
        {searchQuery.length > 0 
          ? 'No results found'
          : 'Search for users and tweets'
        }
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search users and tweets..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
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
          style={[styles.tab, activeTab === 'users' && styles.activeTab]}
          onPress={() => setActiveTab('users')}
        >
          <Text style={[styles.tabText, activeTab === 'users' && styles.activeTabText]}>
            Users
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={searchResults}
          renderItem={activeTab === 'tweets' ? renderTweet : renderUser}
          keyExtractor={(item) => item.id || item.uid}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  searchInput: {
    backgroundColor: '#F7F9FA',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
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
  userItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userDisplayName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#14171A',
  },
  userUsername: {
    fontSize: 14,
    color: '#657786',
  },
  userBio: {
    fontSize: 14,
    color: '#14171A',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#657786',
    textAlign: 'center',
  },
});

export default SearchScreen; 