import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import FastImage from 'react-native-fast-image';
import Button from './Button';
import {setHomeRoot} from '../navigation/roots';

const Success = () => {
  const onDismissPress = () => {
    setHomeRoot();
  };

  return (
    <Pressable onPress={onDismissPress} style={{flex: 1}}>
      <BlurView blurType="dark" blurAmount={10} style={styles.container}>
        <View style={styles.componentContainer}>
          <FastImage
            source={require('../assets/images/success_image.png')}
            resizeMode="contain"
            style={styles.image}
          />
          <View style={{gap: 5}}>
            <Text style={styles.text}>Your subscription is successful!</Text>
            <Text style={styles.text}>Enjoy unlimited access.</Text>
          </View>
          <Button label="Go to Courses" onPress={onDismissPress} />
        </View>
      </BlurView>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  componentContainer: {
    backgroundColor: 'white',
    height: 'auto',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    padding: 45,
    gap: 30,
  },
  image: {
    width: 90,
    height: 90,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default Success;
