import React from 'react';
import {StyleSheet, Text, TextStyle, TouchableOpacity} from 'react-native';

interface IPressableText {
  text: string;
  style?: TextStyle;
  onPress: () => void;
}

const PressableText: React.FC<IPressableText> = ({text, style, onPress}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={[styles.text, style]}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 'auto',
    paddingVertical: 10,
  },
  text: {
    fontSize: 14,
    color: 'black',
  },
});

export default PressableText;
