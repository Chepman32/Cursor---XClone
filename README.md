# TweetClone

A Twitter-like social media app built with React Native CLI and Firebase.

## Features

- **Authentication**: Email/password signup and login with Firebase Auth
- **Tweet Creation**: Compose and post tweets with text (up to 280 characters)
- **Feed**: Real-time home feed with tweets from followed users
- **Interactions**: Like, retweet, and reply to tweets
- **User Profiles**: View user profiles with follow/unfollow functionality
- **Search**: Search for users and tweets
- **Notifications**: Real-time notifications for likes, retweets, and follows
- **Offline Support**: Basic offline capabilities with Firebase persistence
- **Theme Support**: Light/dark theme toggle

## Tech Stack

- **Frontend**: React Native CLI (v0.72+)
- **Backend**: Firebase (Authentication, Firestore, Storage, Cloud Messaging)
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation v6
- **UI Components**: React Native Elements, Vector Icons
- **Form Handling**: Formik with Yup validation
- **Media**: React Native Image Picker, Video support

## Project Structure

```
src/
├── components/          # Reusable UI components
├── config/             # Firebase configuration
├── hooks/              # Custom React hooks
├── navigation/          # Navigation setup
├── redux/              # Redux store and slices
├── screens/            # Screen components
│   └── auth/          # Authentication screens
└── utils/              # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)
- Firebase project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tweetclone
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up Firebase:
   - Create a new Firebase project
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Enable Storage
   - Add your Firebase configuration to `src/config/firebase.js`

4. Run the app:

For iOS:
```bash
npx react-native run-ios
```

For Android:
```bash
npx react-native run-android
```

## Firebase Setup

### Authentication
- Enable Email/Password authentication
- Configure sign-up with email verification

### Firestore Database
Create the following collections:
- `users`: User profiles and data
- `tweets`: Tweet content and metadata
- `notifications`: User notifications
- `follows`: Follow relationships

### Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    // Tweets can be read by anyone, but only created by authenticated users
    match /tweets/{tweetId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    // Comments can be read by anyone, but only created by authenticated users
    match /tweets/{tweetId}/comments/{commentId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    // Notifications can only be read/written by the recipient
    match /notifications/{notificationId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## Features Implementation

### Authentication
- Email/password signup and login
- Email verification
- Password reset
- Persistent authentication state

### Tweet System
- Create tweets with text (280 character limit)
- Like and retweet functionality
- Reply to tweets (threading support)
- Media upload support (images/videos)

### Feed System
- Real-time home feed
- Pull-to-refresh
- Infinite scrolling
- Optimistic updates

### User Management
- User profiles with avatars
- Follow/unfollow functionality
- User search
- Profile editing

### Notifications
- Real-time notifications
- Push notifications (Firebase Cloud Messaging)
- Notification preferences

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- React Native team for the amazing framework
- Firebase team for the backend services
- React Navigation for the navigation solution
- Redux Toolkit for state management 