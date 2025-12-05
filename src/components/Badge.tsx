import React from 'react';
import {Pressable, StyleSheet, ViewStyle} from 'react-native';
import {enableHaptic} from '../utils/functions';

interface IBadge {
  haptic?: boolean;
  pressable?: boolean;
  style?: ViewStyle;
  children: React.ReactNode;
  onPress?: () => void;
}

const Badge: React.FC<IBadge> = ({
  haptic = true,
  pressable = false,
  style,
  children,
  onPress = () => {},
}) => {
  const handlePress = () => {
    enableHaptic(haptic);
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={!pressable}
      style={[styles.container, style]}>
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    height: 'auto',
    width: 'auto',
    overflow: 'hidden',
    borderRadius: 50,
    zIndex: 100,
  },
});

export default Badge;
