// App Colors
export const COLORS = {
  primary: '#1DA1F2',
  secondary: '#657786',
  background: '#FFFFFF',
  surface: '#F7F9FA',
  text: {
    primary: '#14171A',
    secondary: '#657786',
    disabled: '#AAB8C2',
  },
  border: '#E1E8ED',
  success: '#17BF63',
  error: '#E0245E',
  warning: '#FFAD1F',
  like: '#E0245E',
  retweet: '#17BF63',
};

// App Dimensions
export const DIMENSIONS = {
  screenWidth: 375, // Default iPhone width
  screenHeight: 812, // Default iPhone height
  headerHeight: 44,
  tabBarHeight: 49,
  borderRadius: 8,
  borderWidth: 1,
};

// App Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// App Typography
export const TYPOGRAPHY = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  h3: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  h4: {
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal',
  },
  caption: {
    fontSize: 14,
    fontWeight: 'normal',
  },
  small: {
    fontSize: 12,
    fontWeight: 'normal',
  },
};

// Tweet Limits
export const TWEET_LIMITS = {
  maxCharacters: 280,
  maxMediaFiles: 4,
  maxVideoDuration: 140, // seconds
};

// Notification Types
export const NOTIFICATION_TYPES = {
  LIKE: 'like',
  RETWEET: 'retweet',
  FOLLOW: 'follow',
  REPLY: 'reply',
  MENTION: 'mention',
};

// User Roles
export const USER_ROLES = {
  USER: 'user',
  MODERATOR: 'moderator',
  ADMIN: 'admin',
};

// Media Types
export const MEDIA_TYPES = {
  IMAGE: 'image',
  VIDEO: 'video',
  GIF: 'gif',
};

// App Routes
export const ROUTES = {
  // Auth Routes
  LOGIN: 'Login',
  SIGNUP: 'Signup',
  FORGOT_PASSWORD: 'ForgotPassword',
  
  // Main Routes
  HOME: 'Home',
  SEARCH: 'Search',
  NOTIFICATIONS: 'Notifications',
  PROFILE: 'Profile',
  
  // Detail Routes
  TWEET_DETAIL: 'TweetDetail',
  USER_PROFILE: 'UserProfile',
  NEW_TWEET: 'NewTweet',
  SETTINGS: 'Settings',
};

// Firebase Collections
export const FIRESTORE_COLLECTIONS = {
  USERS: 'users',
  TWEETS: 'tweets',
  COMMENTS: 'comments',
  NOTIFICATIONS: 'notifications',
  FOLLOWS: 'follows',
};

// Storage Paths
export const STORAGE_PATHS = {
  PROFILE_PICTURES: 'users/{userId}/profile.jpg',
  TWEET_MEDIA: 'tweets/{tweetId}/media/{fileName}',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  AUTH_ERROR: 'Authentication failed. Please try again.',
  PERMISSION_ERROR: 'You don\'t have permission to perform this action.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  TWEET_POSTED: 'Tweet posted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_RESET: 'Password reset email sent!',
  ACCOUNT_CREATED: 'Account created successfully!',
};

// Validation Rules
export const VALIDATION_RULES = {
  USERNAME: {
    minLength: 3,
    maxLength: 15,
    pattern: /^[a-zA-Z0-9_]+$/,
  },
  PASSWORD: {
    minLength: 6,
    maxLength: 128,
  },
  EMAIL: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  BIO: {
    maxLength: 160,
  },
};

// App Configuration
export const APP_CONFIG = {
  name: 'TweetClone',
  version: '1.0.0',
  buildNumber: '1',
  bundleId: 'com.tweetclone.app',
  supportEmail: 'support@tweetclone.com',
  privacyPolicyUrl: 'https://tweetclone.com/privacy',
  termsOfServiceUrl: 'https://tweetclone.com/terms',
}; 