import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import UserAvatar from './UserAvatar';
import { formatDistanceToNow } from '../utils/dateUtils';

const CommentCard = ({ comment, onUserPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onUserPress(comment.userId)}>
          <UserAvatar user={comment.user} size={32} />
        </TouchableOpacity>
        
        <View style={styles.userInfo}>
          <TouchableOpacity onPress={() => onUserPress(comment.userId)}>
            <Text style={styles.displayName}>
              {comment.user?.displayName || comment.user?.username}
            </Text>
          </TouchableOpacity>
          <Text style={styles.username}>@{comment.user?.username}</Text>
          <Text style={styles.timestamp}>
            {comment.createdAt ? formatDistanceToNow(comment.createdAt.toDate()) : ''}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.commentText}>{comment.text}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="chatbubble-outline" size={16} color="#657786" />
          <Text style={styles.actionText}>Reply</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="heart-outline" size={16} color="#657786" />
          <Text style={styles.actionText}>
            {comment.likes?.length || 0}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="share-outline" size={16} color="#657786" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
    padding: 16,
    paddingLeft: 56, // Indent to show it's a reply
  },
  header: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  userInfo: {
    flex: 1,
    marginLeft: 8,
  },
  displayName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#14171A',
  },
  username: {
    fontSize: 12,
    color: '#657786',
  },
  timestamp: {
    fontSize: 10,
    color: '#657786',
    marginTop: 2,
  },
  content: {
    marginBottom: 8,
  },
  commentText: {
    fontSize: 14,
    color: '#14171A',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  actionText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#657786',
  },
});

export default CommentCard; 