import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { firestore } from '../../config/firebase';

// Async thunks
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async ({ userId }, { rejectWithValue }) => {
    try {
      const snapshot = await firestore()
        .collection('notifications')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .limit(50)
        .get();

      const notifications = [];

      for (const doc of snapshot.docs) {
        const notificationData = { id: doc.id, ...doc.data() };
        
        // Fetch user data for the notification sender
        if (notificationData.fromUserId) {
          const userDoc = await firestore().collection('users').doc(notificationData.fromUserId).get();
          if (userDoc.exists) {
            notificationData.fromUser = userDoc.data();
          }
        }
        
        notifications.push(notificationData);
      }

      return notifications;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const markNotificationAsRead = createAsyncThunk(
  'notifications/markNotificationAsRead',
  async ({ notificationId }, { rejectWithValue }) => {
    try {
      await firestore()
        .collection('notifications')
        .doc(notificationId)
        .update({ read: true });

      return notificationId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const markAllNotificationsAsRead = createAsyncThunk(
  'notifications/markAllNotificationsAsRead',
  async ({ userId }, { rejectWithValue }) => {
    try {
      const batch = firestore().batch();
      const snapshot = await firestore()
        .collection('notifications')
        .where('userId', '==', userId)
        .where('read', '==', false)
        .get();

      snapshot.docs.forEach(doc => {
        batch.update(doc.ref, { read: true });
      });

      await batch.commit();
      return snapshot.docs.map(doc => doc.id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createNotification = createAsyncThunk(
  'notifications/createNotification',
  async ({ userId, type, fromUserId, tweetId = null, message }, { rejectWithValue }) => {
    try {
      // Don't create notification if it's the same user
      if (userId === fromUserId) {
        return null;
      }

      const notificationData = {
        userId,
        type,
        fromUserId,
        tweetId,
        message,
        read: false,
        createdAt: firestore.FieldValue.serverTimestamp(),
      };

      const docRef = await firestore().collection('notifications').add(notificationData);
      return { id: docRef.id, ...notificationData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      if (!action.payload.read) {
        state.unreadCount += 1;
      }
    },
    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload;
        state.unreadCount = action.payload.filter(n => !n.read).length;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Mark as Read
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const notificationId = action.payload;
        const notification = state.notifications.find(n => n.id === notificationId);
        if (notification && !notification.read) {
          notification.read = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      // Mark All as Read
      .addCase(markAllNotificationsAsRead.fulfilled, (state, action) => {
        const notificationIds = action.payload;
        state.notifications.forEach(notification => {
          if (notificationIds.includes(notification.id)) {
            notification.read = true;
          }
        });
        state.unreadCount = 0;
      })
      // Create Notification
      .addCase(createNotification.fulfilled, (state, action) => {
        if (action.payload) {
          state.notifications.unshift(action.payload);
          if (!action.payload.read) {
            state.unreadCount += 1;
          }
        }
      });
  },
});

export const { clearError, addNotification, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer; 