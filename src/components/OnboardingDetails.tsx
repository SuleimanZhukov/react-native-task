import FastImage, {Source} from 'react-native-fast-image';
import React from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';
import {useThemeContext} from '../hooks/useThemeContext';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface IOnboardingDetails {
  image: Source;
  firstRow: string;
  secondRow: string;
  description: string;
}

const OnboardingDetails: React.FC<IOnboardingDetails> = ({
  image,
  firstRow,
  secondRow,
  description,
}) => {
  const {colors} = useThemeContext();

  return (
    <View style={styles.container}>
      <FastImage source={image} resizeMode="cover" style={styles.image} />

      <Text style={styles.firstRow}>{firstRow}</Text>
      <Text style={[styles.secondRow, {color: colors.primary.brand}]}>
        {secondRow}
      </Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
  },
  image: {
    width: 'auto',
    height: '65%',
    borderRadius: 30,
    marginBottom: 20,
  },
  firstRow: {
    fontWeight: '300',
    fontSize: 30,
  },
  secondRow: {
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 60,
  },
  description: {
    marginTop: 10,
    width: '80%',
    fontWeight: '300',
    fontSize: 18,
  },
});

export default OnboardingDetails;
