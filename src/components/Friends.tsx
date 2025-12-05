import FastImage, {Source} from 'react-native-fast-image';
import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useThemeContext} from '../hooks/useThemeContext';

interface IFriends {
  images: Source[];
}

const Friends: React.FC<IFriends> = ({images}) => {
  const {colors} = useThemeContext();

  useEffect(() => {}, [images.length]);

  if (images.length < 1) return null;

  return (
    <View style={styles.container}>
      {images.map(
        (item, index) =>
          index < 5 &&
          (index === 4 ? (
            <View
              style={[
                styles.imageContainer,
                {backgroundColor: colors.background.primary},
              ]}
              key={`friends-images-${index}`}>
              <Text style={styles.plusImages}>{`+${images.length - 4}`}</Text>
            </View>
          ) : (
            <View style={styles.imageContainer} key={`friends-images-${index}`}>
              <FastImage
                resizeMode="cover"
                source={item}
                style={styles.image}
              />
            </View>
          )),
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 'auto',
    width: 'auto',
  },
  imageContainer: {
    width: 45,
    height: 45,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 25,
    overflow: 'hidden',
    marginEnd: -20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  plusImages: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Friends;
