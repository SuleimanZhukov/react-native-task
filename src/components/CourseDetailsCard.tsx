import React from 'react';
import {Pressable, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Details from './Details';
import Icon from './Icon';

export interface ICourseDetailsCard {
  name: string;
  lessons: number;
  chapters: number;
  duration: string;
  style?: ViewStyle;
  onPress: () => void;
}

const CourseDetailsCard: React.FC<ICourseDetailsCard> = ({
  name,
  lessons,
  chapters,
  duration,
  style,
  onPress,
}) => {
  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.descriptionContainer}>
        <Text numberOfLines={1} style={styles.title}>
          {name}
        </Text>
        <Details
          leftSide={`${lessons} lessons`}
          rightSide={`${chapters} Chapters`}
        />
      </View>
      <View style={styles.numbersContainer}>
        <Icon.Feather size={20} name="arrow-up-right" />
        <Text style={styles.period}>{duration}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flexDirection: 'row',
    height: 'auto',
    width: '100%',
    overflow: 'hidden',
    borderRadius: 30,
  },
  descriptionContainer: {
    flex: 3,
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: 15,
  },
  detailsContainer: {
    flexDirection: 'row',
    gap: 5,
  },
  numbersContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    padding: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 5,
  },
  description: {
    fontSize: 12,
    color: 'darkgray',
  },
  period: {
    fontSize: 12,
  },
});

export default CourseDetailsCard;
