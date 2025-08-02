import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { likeTweet, retweetTweet } from '../redux/slices/tweetsSlice';
import UserAvatar from './UserAvatar';
import { formatDistanceToNow } from '../utils/dateUtils';

const { width } = Dimensions.get('window');

const TweetCard = ({ tweet, onPress, onUserPress }) => {
  const dispatch = useAppDispatch();
  const { user: currentUser } = useAppSelector(state => state.auth);

  const handleLike = async () => {
    if (!currentUser) return;
    
    try {
      await dispatch(likeTweet({ 
        tweetId: tweet.id, 
        userId: currentUser.uid 
      })).unwrap();
    } catch (error) {
      console.error('Failed to like tweet:', error);
    }
  };

  const handleRetweet = async () => {
    if (!currentUser) return;
    
    try {
      await dispatch(retweetTweet({ 
        tweetId: tweet.id, 
        userId: currentUser.uid 
      })).unwrap();
    } catch (error) {
      console.error('Failed to retweet:', error);
    }
  };

  const handleReply = () => {
    // Navigate to reply screen
    onPress(tweet);
  };

  const isLiked = tweet.likes?.includes(currentUser?.uid);
  const isRetweeted = tweet.retweets?.includes(currentUser?.uid);

  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(tweet)}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onUserPress(tweet.userId)}>
          <UserAvatar user={tweet.user} size={40} />
        </TouchableOpacity>
        
        <View style={styles.userInfo}>
          <TouchableOpacity onPress={() => onUserPress(tweet.userId)}>
            <Text style={styles.displayName}>
              {tweet.user?.displayName || tweet.user?.username}
            </Text>
          </TouchableOpacity>
          <Text style={styles.username}>@{tweet.user?.username}</Text>
          <Text style={styles.timestamp}>
            {tweet.createdAt ? formatDistanceToNow(tweet.createdAt.toDate()) : ''}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.tweetText}>{tweet.text}</Text>
        
        {tweet.media && tweet.media.length > 0 && (
          <View style={styles.mediaContainer}>
            {tweet.media.map((mediaUrl, index) => (
              <Image
                key={index}
                source={{ uri: mediaUrl }}
                style={styles.mediaImage}
                resizeMode="cover"
              />
            ))}
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleReply}>
          <Icon name="chatbubble-outline" size={20} color="#657786" />
          <Text style={styles.actionText}>
            {tweet.comments?.length || 0}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleRetweet}>
          <Icon 
            name={isRetweeted ? "repeat" : "repeat-outline"} 
            size={20} 
            color={isRetweeted ? "#17BF63" : "#657786"} 
          />
          <Text style={[styles.actionText, isRetweeted && styles.retweetedText]}>
            {tweet.retweets?.length || 0}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Icon 
            name={isLiked ? "heart" : "heart-outline"} 
            size={20} 
            color={isLiked ? "#E0245E" : "#657786"} 
          />
          <Text style={[styles.actionText, isLiked && styles.likedText]}>
            {tweet.likes?.length || 0}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="share-outline" size={20} color="#657786" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  displayName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#14171A',
  },
  username: {
    fontSize: 14,
    color: '#657786',
  },
  timestamp: {
    fontSize: 12,
    color: '#657786',
    marginTop: 2,
  },
  content: {
    marginBottom: 12,
  },
  tweetText: {
    fontSize: 16,
    color: '#14171A',
    lineHeight: 22,
  },
  mediaContainer: {
    marginTop: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  mediaImage: {
    width: width - 64,
    height: 200,
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  actionText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#657786',
  },
  likedText: {
    color: '#E0245E',
  },
  retweetedText: {
    color: '#17BF63',
  },
});

export default TweetCard; 