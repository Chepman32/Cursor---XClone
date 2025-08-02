import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import messaging from '@react-native-firebase/messaging';

// Enable offline persistence for Firestore
firestore().enablePersistence()
  .catch((err) => {
    if (err.code === 'failed-precondition') {
      // Multiple tabs open, persistence can only be enabled in one tab at a time
      console.log('Persistence failed - multiple tabs open');
    } else if (err.code === 'unimplemented') {
      // The current browser doesn't support persistence
      console.log('Persistence not supported');
    }
  });

// Firestore security rules reference
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     // Users can only read/write their own data
//     match /users/{userId} {
//       allow read, write: if request.auth != null && request.auth.uid == userId;
//     }
//     // Tweets can be read by anyone, but only created by authenticated users
//     match /tweets/{tweetId} {
//       allow read: if true;
//       allow create: if request.auth != null;
//       allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
//     }
//     // Comments can be read by anyone, but only created by authenticated users
//     match /tweets/{tweetId}/comments/{commentId} {
//       allow read: if true;
//       allow create: if request.auth != null;
//       allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
//     }
//     // Notifications can only be read/written by the recipient
//     match /notifications/{notificationId} {
//       allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
//     }
//   }
// }

export { auth, firestore, storage, messaging }; 