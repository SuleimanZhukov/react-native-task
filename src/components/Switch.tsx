import React from 'react';
import {Switch as RNSwitch, StyleSheet, Text, View} from 'react-native';
import {useThemeContext} from '../hooks/useThemeContext';

const SWITCH_SIZE = 0.75;

interface ISwitch {
  label: string;
  value: boolean;
  onToggle: () => void;
}

const Switch: React.FC<ISwitch> = ({label, value, onToggle}) => {
  const {colors} = useThemeContext();

  return (
    <View style={styles.container}>
      <RNSwitch
        style={styles.switch}
        trackColor={{false: '#767577', true: colors.primary.brand}}
        onValueChange={onToggle}
        value={value}
      />
      <Text>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 10,
  },
  switch: {
    alignSelf: 'center',
    transform: [{scaleX: SWITCH_SIZE}, {scaleY: SWITCH_SIZE}],
  },
});

export default Switch;
