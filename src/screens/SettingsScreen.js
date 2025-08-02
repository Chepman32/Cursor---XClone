import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { signOutUser } from '../redux/slices/authSlice';
import { toggleTheme } from '../redux/slices/uiSlice';

const SettingsScreen = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { theme } = useAppSelector(state => state.ui);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await dispatch(signOutUser()).unwrap();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout');
            }
          }
        },
      ]
    );
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleEditProfile = () => {
    // TODO: Navigate to edit profile screen
    Alert.alert('Coming Soon', 'Edit profile will be implemented soon');
  };

  const handlePrivacySettings = () => {
    // TODO: Navigate to privacy settings
    Alert.alert('Coming Soon', 'Privacy settings will be implemented soon');
  };

  const handleNotificationsSettings = () => {
    // TODO: Navigate to notifications settings
    Alert.alert('Coming Soon', 'Notification settings will be implemented soon');
  };

  const handleHelp = () => {
    // TODO: Navigate to help screen
    Alert.alert('Coming Soon', 'Help section will be implemented soon');
  };

  const renderSettingItem = (title, subtitle, onPress, icon = '') => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingContent}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Text style={styles.settingArrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        {renderSettingItem('Edit Profile', 'Change your profile information', handleEditProfile, '👤')}
        {renderSettingItem('Privacy', 'Manage your privacy settings', handlePrivacySettings, '🔒')}
        {renderSettingItem('Notifications', 'Manage notification preferences', handleNotificationsSettings, '🔔')}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App</Text>
        {renderSettingItem(
          'Theme', 
          `Current: ${theme === 'dark' ? 'Dark' : 'Light'}`, 
          handleThemeToggle, 
          '🎨'
        )}
        {renderSettingItem('Help', 'Get help and support', handleHelp, '❓')}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Info</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Username</Text>
          <Text style={styles.infoValue}>@{user?.username}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#14171A',
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#14171A',
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#657786',
    marginTop: 2,
  },
  settingArrow: {
    fontSize: 18,
    color: '#657786',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
  },
  infoLabel: {
    fontSize: 16,
    color: '#657786',
  },
  infoValue: {
    fontSize: 16,
    color: '#14171A',
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#E0245E',
    marginHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen; 