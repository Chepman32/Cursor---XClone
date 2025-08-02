# TweetClone Setup Guide

This guide will help you set up the TweetClone app on your local development environment.

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **React Native CLI** (`npm install -g @react-native-community/cli`)
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)
- **Firebase account** (for backend services)

## Step 1: Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd tweetclone

# Install dependencies
npm install
# or
yarn install
```

## Step 2: Firebase Setup

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "TweetClone"
4. Enable Google Analytics (optional)
5. Click "Create project"

### 2.2 Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password"
5. Click "Save"

### 2.3 Create Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location close to your users
5. Click "Done"

### 2.4 Set Up Firestore Security Rules

1. In Firestore Database, go to "Rules" tab
2. Replace the default rules with:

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

3. Click "Publish"

### 2.5 Enable Storage

1. In Firebase Console, go to "Storage"
2. Click "Get started"
3. Choose "Start in test mode" (for development)
4. Select a location
5. Click "Done"

### 2.6 Get Firebase Configuration

1. In Firebase Console, go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" and select "Web"
4. Register app with name "TweetClone Web"
5. Copy the configuration object

### 2.7 Configure Firebase in the App

1. Create a new file: `src/config/firebaseConfig.js`
2. Add your Firebase configuration:

```javascript
export const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

3. Update `src/config/firebase.js` to import this configuration

## Step 3: iOS Setup (macOS only)

### 3.1 Install iOS Dependencies

```bash
cd ios
pod install
cd ..
```

### 3.2 Configure iOS App

1. Open `ios/TweetClone.xcworkspace` in Xcode
2. Select the project in the navigator
3. Go to "Signing & Capabilities"
4. Select your team and bundle identifier
5. Build and run the project

## Step 4: Android Setup

### 4.1 Configure Android App

1. Open `android/app/build.gradle`
2. Update `applicationId` to your desired package name
3. Update `versionCode` and `versionName` as needed

### 4.2 Add Google Services

1. Download `google-services.json` from Firebase Console
2. Place it in `android/app/` directory

## Step 5: Run the App

### For iOS:
```bash
npx react-native run-ios
```

### For Android:
```bash
npx react-native run-android
```

## Step 6: Testing the App

1. **Authentication**: Try creating an account and logging in
2. **Tweet Creation**: Create a new tweet from the home screen
3. **Feed**: Check if tweets appear in the home feed
4. **Profile**: View and edit your profile
5. **Search**: Test the search functionality
6. **Notifications**: Check if notifications work

## Troubleshooting

### Common Issues

1. **Metro bundler issues**:
   ```bash
   npx react-native start --reset-cache
   ```

2. **iOS build issues**:
   ```bash
   cd ios
   pod deintegrate
   pod install
   cd ..
   ```

3. **Android build issues**:
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

4. **Firebase connection issues**:
   - Check your Firebase configuration
   - Verify Firestore rules are published
   - Check network connectivity

### Debug Mode

To enable debug mode:

1. Shake the device or press `Cmd+D` (iOS) / `Cmd+M` (Android)
2. Select "Debug" from the menu
3. Open Chrome DevTools for debugging

## Production Deployment

### iOS App Store

1. Archive the app in Xcode
2. Upload to App Store Connect
3. Submit for review

### Android Play Store

1. Generate signed APK:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
2. Upload to Google Play Console
3. Submit for review

## Environment Variables

Create a `.env` file in the root directory:

```env
FIREBASE_API_KEY=your-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id
```

## Additional Configuration

### Push Notifications

1. Enable Firebase Cloud Messaging
2. Configure APNs (iOS) and FCM (Android)
3. Update notification handling in the app

### Analytics

1. Enable Firebase Analytics
2. Add custom events for user actions
3. Monitor app usage and performance

### Crash Reporting

1. Enable Firebase Crashlytics
2. Test crash reporting functionality
3. Monitor crash reports in Firebase Console

## Support

If you encounter any issues:

1. Check the [React Native documentation](https://reactnative.dev/)
2. Check the [Firebase documentation](https://firebase.google.com/docs)
3. Open an issue in the project repository
4. Contact the development team

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License. 