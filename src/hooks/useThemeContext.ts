import {useContext} from 'react';
import ThemeContext from '../contexts/Theme';
import {compileColors} from '../HOC/ThemeWrapper';

export function useThemeContext() {
  let {colors, changeScheme, scheme} = useContext(ThemeContext);

  // @ts-ignore
  colors = compileColors('light');

  return {colors, changeScheme, scheme};
}
