import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useThemeContext} from '../hooks/useThemeContext';

interface IContainer {
  style?: ViewStyle;
  children: React.ReactNode;
}

const Container: React.FC<IContainer> = ({style, children}) => {
  const {colors} = useThemeContext();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: colors.background.primary},
        {paddingTop: insets.top},
        style,
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
});

export default Container;
