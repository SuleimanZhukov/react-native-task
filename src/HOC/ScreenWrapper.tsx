import React from 'react';
import ThemeWrapper from './ThemeWrapper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

function ScreenWrapper(props: any, Component: React.FC) {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <ThemeWrapper componentId={props.componentId}>
          <Component {...props} />
        </ThemeWrapper>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default ScreenWrapper;
