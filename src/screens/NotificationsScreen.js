import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { fetchNotifications } from '../redux/slices/notificationsSlice';
import UserAvatar from '../components/UserAvatar';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatDistanceToNow } from '../utils/dateUtils';

const NotificationsScreen = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { notifications, loading } = useAppSelector(state => state.notifications);

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user) return;
    
    try {
      await dispatch(fetchNotifications({ userId: user.uid })).unwrap();
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return 'heart';
      case 'retweet':
        return 'repeat';
      case 'follow':
        return 'person-add';
      case 'reply':
        return 'chatbubble';
      default:
        return 'notifications';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'like':
        return '#E0245E';
      case 'retweet':
        return '#17BF63';
      case 'follow':
        return '#1DA1F2';
      case 'reply':
        return '#1DA1F2';
      default:
        return '#657786';
    }
  };

  const handleNotificationPress = (notification) => {
    if (notification.tweetId) {
      // Navigate to tweet detail
      navigation.navigate('TweetDetail', { tweetId: notification.tweetId });
    } else if (notification.fromUserId) {
      // Navigate to user profile
      navigation.navigate('UserProfile', { userId: notification.fromUserId });
    }
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity 
      style={[styles.notificationItem, !item.read && styles.unreadNotification]}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={styles.notificationIcon}>
        <UserAvatar user={item.fromUser} size={40} />
        <View style={[styles.actionIcon, { backgroundColor: getNotificationColor(item.type) }]}>
          <Text style={styles.actionIconText}>
            {getNotificationIcon(item.type)}
          </Text>
        </View>
      </View>
      
      <View style={styles.notificationContent}>
        <Text style={styles.notificationText}>
          <Text style={styles.username}>
            {item.fromUser?.username || 'Someone'}
          </Text>
          {' '}
          {item.message}
        </Text>
        <Text style={styles.timestamp}>
          {item.createdAt ? formatDistanceToNow(item.createdAt.toDate()) : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No notifications yet</Text>
      <Text style={styles.emptyStateSubtext}>
        When you get notifications, they'll show up here
      </Text>
    </View>
  );

  if (loading && notifications.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  notificationItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  unreadNotification: {
    backgroundColor: '#F7F9FA',
  },
  notificationIcon: {
    position: 'relative',
    marginRight: 12,
  },
  actionIcon: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIconText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  notificationContent: {
    flex: 1,
  },
  notificationText: {
    fontSize: 14,
    color: '#14171A',
    lineHeight: 20,
  },
  username: {
    fontWeight: 'bold',
  },
  timestamp: {
    fontSize: 12,
    color: '#657786',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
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

export default NotificationsScreen; 