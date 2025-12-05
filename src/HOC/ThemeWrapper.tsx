import React, {useEffect, useCallback} from 'react';
import ThemeContext from '../contexts/Theme';
import {COLOR_MODE, STORAGE_KEYS} from '../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setDefaultOptions} from '../navigation';
import {setHomeRoot} from '../navigation/roots';
import {ComponentEvent} from 'react-native-navigation';

export function compileColors(mode: COLOR_MODE) {
  return {
    background: {
      primary: mode === 'dark' ? '#272727ff' : '#F8F1F1',
    },
    fillColors: {
      systemFill: mode === 'dark' ? 'rgb(133,133,139)' : '#F8F1F1',
    },
    gray: {
      gray1: mode === 'dark' ? 'rgb(142,142,147)' : 'rgb(142, 142, 147)',
      gray2: mode === 'dark' ? 'rgb(99,99,102)' : 'rgb(174,174,178)',
    },
    primary: {
      brand: '#357a88',
      secondary: '#0B3954',
      yellow: '#FAAD3B',
      gray: '#F9FAFB',
      black: '#445052',
      white: 'white',
    },
  };
}
const ThemeWrapper = (props: {
  componentId: ComponentEvent;
  children: React.ReactNode;
}) => {
  const changeScheme = async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, 'light');
    setTimeout(() => {
      // @ts-ignore
      setDefaultOptions('light');
      setHomeRoot();
    }, 100);
  };

  useEffect(() => {
    // @ts-ignore
    setDefaultOptions('light');
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        // @ts-ignore
        colors: {},
        scheme: 'light',
        changeScheme,
      }}>
      {props.children}
    </ThemeContext.Provider>
  );
};

export default ThemeWrapper;
