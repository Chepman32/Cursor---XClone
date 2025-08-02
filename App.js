import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import NetInfo from '@react-native-async-storage/async-storage';

import { store } from './src/redux/store';
import { checkAuthState } from './src/redux/slices/authSlice';
import { setOnlineStatus } from './src/redux/slices/uiSlice';
import AppNavigator from './src/navigation/AppNavigator';
import OfflineBanner from './src/components/OfflineBanner';
import SplashScreen from './src/components/SplashScreen';
import { useAppDispatch, useAppSelector } from './src/hooks/reduxHooks';

const AppContent = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, loading } = useAppSelector(state => state.auth);
  const { theme, showOfflineBanner } = useAppSelector(state => state.ui);

  useEffect(() => {
    // Check authentication state on app start
    dispatch(checkAuthState());

    // Monitor network connectivity
    const unsubscribe = NetInfo.addEventListener(state => {
      dispatch(setOnlineStatus(state.isConnected));
    });

    return () => unsubscribe();
  }, [dispatch]);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme === 'dark' ? '#000' : '#fff'}
      />
      <AppNavigator isAuthenticated={isAuthenticated} />
      {showOfflineBanner && <OfflineBanner />}
    </>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <AppContent />
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App; 