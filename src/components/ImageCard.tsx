import React from 'react';
import {Pressable, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Badge from './Badge';
import Icon from './Icon';
import FastImage from 'react-native-fast-image';
import {useThemeContext} from '../hooks/useThemeContext';

interface IImageCard {
  style?: ViewStyle;
  onPress: () => void;
}

const ImageCard: React.FC<IImageCard> = ({style, onPress}) => {
  const {colors} = useThemeContext();

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Badge style={styles.priceBadge}>
          <Text style={styles.price}>$250</Text>
        </Badge>

        <FastImage
          source={require('../assets/images/trending_image_01.png')}
          style={styles.image}
        />

        <Badge style={styles.iconBadge}>
          <Icon.FontAwesome5 size={25} name="folder" />
        </Badge>
      </View>

      <Text style={styles.title}>Visual Design</Text>
      <View style={styles.authorContainer}>
        <Text style={styles.author}>By:</Text>
        <Text
          style={[styles.author, styles.name, {color: colors.primary.brand}]}>
          Luis John
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 'auto',
    width: '100%',
    overflow: 'hidden',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
  },
  authorContainer: {
    flexDirection: 'row',
    marginTop: 2,
    gap: 5,
  },
  author: {
    fontSize: 13,
    fontWeight: '400',
  },
  name: {
    fontWeight: '600',
  },
  imageContainer: {
    position: 'relative',
    width: 'auto',
    height: 'auto',
  },
  image: {
    height: 200,
    width: '100%',
    backgroundColor: 'orange',
    borderRadius: 30,
    overflow: 'hidden',
  },
  priceBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    margin: 10,
    paddingVertical: 7,
    paddingHorizontal: 15,
  },
  price: {
    fontWeight: '600',
    fontSize: 12,
  },
  iconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    margin: 10,
    padding: 7,
  },
});

export default ImageCard;
