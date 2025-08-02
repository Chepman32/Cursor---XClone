import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { createTweet } from '../redux/slices/tweetsSlice';
import UserAvatar from '../components/UserAvatar';

const NewTweetScreen = ({ navigation, route }) => {
  const [text, setText] = useState('');
  const [media, setMedia] = useState([]);
  
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { loading } = useAppSelector(state => state.tweets);

  const { replyTo, threadId } = route.params || {};

  const handlePost = async () => {
    if (!text.trim()) {
      Alert.alert('Error', 'Please enter some text');
      return;
    }

    if (text.length > 280) {
      Alert.alert('Error', 'Tweet must be 280 characters or less');
      return;
    }

    try {
      await dispatch(createTweet({
        text: text.trim(),
        media,
        replyTo,
        threadId,
      })).unwrap();
      
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to post tweet');
    }
  };

  const handleCancel = () => {
    if (text.trim()) {
      Alert.alert(
        'Discard Tweet?',
        'Are you sure you want to discard this tweet?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: () => navigation.goBack() },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  const handleAddMedia = () => {
    // TODO: Implement media picker
    Alert.alert('Coming Soon', 'Media upload will be implemented soon');
  };

  const charactersLeft = 280 - text.length;
  const canPost = text.trim().length > 0 && charactersLeft >= 0;

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel}>
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.postButton, !canPost && styles.postButtonDisabled]}
          onPress={handlePost}
          disabled={!canPost || loading}
        >
          <Text style={[styles.postButtonText, !canPost && styles.postButtonTextDisabled]}>
            {loading ? 'Posting...' : 'Post'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.tweetContainer}>
          <UserAvatar user={user} size={40} />
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder={replyTo ? "Tweet your reply" : "What's happening?"}
              value={text}
              onChangeText={setText}
              multiline
              maxLength={280}
              autoFocus
            />
            
            {replyTo && (
              <View style={styles.replyIndicator}>
                <Text style={styles.replyText}>Replying to a tweet</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleAddMedia}>
            <Text style={styles.actionIcon}>📷</Text>
          </TouchableOpacity>
          
          <View style={styles.characterCount}>
            <Text style={[
              styles.characterCountText,
              charactersLeft < 20 && styles.characterCountWarning
            ]}>
              {charactersLeft}
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  cancelButton: {
    color: '#1DA1F2',
    fontSize: 16,
  },
  postButton: {
    backgroundColor: '#1DA1F2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonDisabled: {
    backgroundColor: '#AAB8C2',
  },
  postButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  postButtonTextDisabled: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  tweetContainer: {
    flexDirection: 'row',
    padding: 16,
  },
  inputContainer: {
    flex: 1,
    marginLeft: 12,
  },
  textInput: {
    fontSize: 18,
    color: '#14171A',
    lineHeight: 24,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  replyIndicator: {
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#F7F9FA',
    borderRadius: 4,
  },
  replyText: {
    fontSize: 12,
    color: '#657786',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E1E8ED',
  },
  actionButton: {
    padding: 8,
  },
  actionIcon: {
    fontSize: 20,
  },
  characterCount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  characterCountText: {
    fontSize: 14,
    color: '#657786',
  },
  characterCountWarning: {
    color: '#E0245E',
  },
});

export default NewTweetScreen; 