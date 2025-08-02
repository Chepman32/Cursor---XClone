import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const UserAvatar = ({ user, size = 40 }) => {
  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = user?.displayName || user?.username || 'User';
  const profilePic = user?.profilePic;

  if (profilePic) {
    return (
      <Image
        source={{ uri: profilePic }}
        style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}
        resizeMode="cover"
      />
    );
  }

  return (
    <View style={[styles.avatarPlaceholder, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.initials, { fontSize: size * 0.4 }]}>
        {getInitials(displayName)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: '#E1E8ED',
  },
  avatarPlaceholder: {
    backgroundColor: '#1DA1F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default UserAvatar; 