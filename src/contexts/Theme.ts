import React from 'react';
import {compileColors} from '../HOC/ThemeWrapper';

type Theme = {
  colors: {
    gray: {
      gray1: string;
      gray2: string;
    };
    background: {
      primary: string;
    };
    fillColors: {
      systemFill: string;
    };
    primary: {
      brand: string;
      secondary: string;
      yellow: string;
      black: string;
      white: string;
      gray: string;
    };
  };
  scheme: string;
  changeScheme: () => void;
};

const ThemeContext = React.createContext<Theme>({
  // @ts-ignore
  colors: {},
  changeScheme: () => {},
});

export default ThemeContext;
