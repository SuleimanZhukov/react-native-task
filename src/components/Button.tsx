import {enableHaptic} from '../utils/functions';
import {LinearGradient} from 'react-native-linear-gradient';
import React from 'react';
import {Pressable, StyleSheet, Text, TextStyle, ViewStyle} from 'react-native';
import Icon from './Icon';
import {useThemeContext} from '../hooks/useThemeContext';

interface IButton {
  label: string;
  haptic?: boolean;
  style?: ViewStyle;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  gradient?: string[];
  icon?: string;
  onPress: Function;
}

const Button: React.FC<IButton> = ({
  label,
  haptic = false,
  style,
  buttonStyle,
  textStyle,
  gradient = ['#357a88', '#193b54'],
  icon,
  onPress,
}) => {
  const {colors} = useThemeContext();

  const handlePress = () => {
    enableHaptic(haptic);
    onPress();
  };

  return (
    <Pressable style={[styles.container, style]} onPress={handlePress}>
      <LinearGradient
        colors={gradient}
        start={{x: 0.1, y: 0.2}}
        style={[styles.button, buttonStyle]}>
        {icon ? (
          <Icon.FontAwesome5
            style={{alignSelf: 'center'}}
            name={icon}
            size={20}
          />
        ) : null}
        <Text style={[styles.label, textStyle]}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 'auto',
    width: 'auto',
    overflow: 'hidden',
  },
  label: {
    fontSize: 14,
    color: 'white',
  },
  button: {
    flexDirection: 'row',
    gap: 10,
    width: 'auto',
    justifyContent: 'center',
    alignContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 100,
  },
});

export default Button;
