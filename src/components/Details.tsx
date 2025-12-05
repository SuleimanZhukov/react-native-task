import React from 'react';
import {StyleSheet, Text, View, ViewStyle} from 'react-native';
import Icon from './Icon';

interface IDetails {
  leftSide: string;
  rightSide: string;
  iconSize?: number;
  fontSize?: number;
  style?: ViewStyle;
}

const Details: React.FC<IDetails> = ({
  leftSide,
  rightSide,
  iconSize = 15,
  fontSize = 12,
  style,
}) => {
  return (
    <View style={[styles.detailsContainer, style]}>
      <Icon.MaterialIcons size={iconSize} name="menu-book" color="gray" />
      <Text style={{...styles.lessons, fontSize}}>{leftSide}</Text>
      <Text style={[{...styles.lessons, fontSize}, {fontWeight: '900'}]}>
        •
      </Text>
      <Text style={{...styles.lessons, fontSize}}>{rightSide}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  lessons: {
    color: 'darkgray',
  },
  period: {},
});

export default Details;
