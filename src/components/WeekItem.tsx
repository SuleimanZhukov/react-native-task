import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {useThemeContext} from '../hooks/useThemeContext';

interface IWeekItem {
  weeks: number[];
  label: string;
}

const WeekItem: React.FC<IWeekItem> = ({weeks, label}) => {
  const {colors} = useThemeContext();

  return (
    <View style={styles.container}>
      <View
        style={[styles.iconContainer, {backgroundColor: colors.primary.brand}]}>
        <Icon.MaterialIcons size={20} name="menu-book" color="white" />
      </View>
      <View>
        <Text style={styles.weeks}>{`Week ${weeks
          .toString()
          .replace(',', '-')}:`}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    height: 'auto',
    paddingVertical: 10,
    gap: 10,
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 25,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weeks: {
    fontSize: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default WeekItem;
