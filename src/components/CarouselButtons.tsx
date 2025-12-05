import React from 'react';
import {StyleSheet, View} from 'react-native';
import PressableText from './PressableText';
import {useThemeContext} from '../hooks/useThemeContext';

interface ICarouselButton {
  index: number;
  onPressSkip: () => void;
  onPressNext: () => void;
}

const CarouselButtons: React.FC<ICarouselButton> = ({
  index,
  onPressSkip,
  onPressNext,
}) => {
  const {colors} = useThemeContext();

  return (
    <View style={styles.container}>
      <PressableText text="Skip" onPress={onPressSkip} />

      <View style={styles.dotsContainer}>
        {Array.from(Array(2).keys()).map((item, innerIndex) => (
          <View
            key={`carousel-dot-${item}`}
            style={[
              styles.dot,
              {
                backgroundColor:
                  innerIndex === index
                    ? colors.background.primary
                    : '#d1d1d1ff',
              },
            ]}
          />
        ))}
      </View>

      <PressableText text="Next" onPress={onPressNext} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 'auto',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 5,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
  },
});

export default CarouselButtons;
