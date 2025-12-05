import React from 'react';
import {Pressable, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Icon from './Icon';
import {useThemeContext} from '../hooks/useThemeContext';

interface IProfileItem {
  label?: string;
  style?: ViewStyle;
  children?: React.ReactNode;
  onPress?: () => void;
}

const ProfileItem: React.FC<IProfileItem> = ({
  label,
  style,
  children,
  onPress,
}) => {
  const {colors} = useThemeContext();

  return (
    <Pressable style={[styles.item, style]} onPress={onPress}>
      {children ? (
        children
      ) : (
        <>
          <Text style={styles.label}>{label}</Text>
          <View
            style={[
              styles.iconContainer,
              {backgroundColor: colors.primary.brand},
            ]}>
            <Icon.Feather size={20} name="arrow-up-right" color="white" />
          </View>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  label: {
    fontWeight: '600',
    fontSize: 14,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 45,
    height: 45,
    borderRadius: 25,
  },
});

export default ProfileItem;
