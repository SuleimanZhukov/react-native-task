import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native';
import Container from '../components/Container';
import 'react-native-reanimated';
import FastImage from 'react-native-fast-image';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {STORAGE_KEYS} from '../constants';
import {
  setLoginRoot,
  setHomeRoot,
  setOnboardingRoot,
} from '../navigation/roots';

const SplashScreen = () => {
  const getToken = async () => {
    let token = await AsyncStorage.getItem(STORAGE_KEYS.SESSION_TOKEN);
    return token;
  };

  const rehydateStoreData = () => {
    return new Promise(async (resolve, reject) => {
      try {
        resolve([]);
      } catch (e) {
        reject(e);
      }
    });
  };

  useEffect(() => {
    getToken().then(async token => {
      let didShowOnboarding = await AsyncStorage.getItem(
        STORAGE_KEYS.DID_SHOW_ONBOARDING,
      );

      if (token != null) {
        await rehydateStoreData().then(() => {
          setHomeRoot();
        });
      } else if (didShowOnboarding !== 'true') {
        setOnboardingRoot();
      } else {
        setLoginRoot();
      }
    });
  }, []);

  return (
    <Container>
      <FastImage
        style={styles.image}
        resizeMode="contain"
        source={require('../assets/images/splash_image.png')}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
  image: {
    height: '100%',
    width: '100%',
  },
});

export default SplashScreen;
