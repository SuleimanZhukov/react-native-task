import {
  setHomeRoot,
  setLoginRoot,
  setOnboardingRoot,
  showSplashScreen,
} from './roots';
import loadScreens from './screens';
import {
  Navigation,
  OptionsTopBar,
  CommandName,
  NavigationButtonPressedEvent,
} from 'react-native-navigation';
import {COLOR_MODE, STORAGE_KEYS} from '../constants';
import {Appearance, Dimensions, LogBox} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

//@ts-ignore
console.disableYellowBox = true;

console.ignoredYellowBox = ['Warning: Each', 'Warning: Failed'];
LogBox.ignoreAllLogs();

export default async () => {
  setDefaultOptions(Appearance.getColorScheme());
  Appearance.addChangeListener(({colorScheme}) =>
    setDefaultOptions(colorScheme),
  );

  loadScreens();

  showSplashScreen(async () => {
    let token = await AsyncStorage.getItem(STORAGE_KEYS.SESSION_TOKEN);
    if (token) {
      setHomeRoot();
    }

    let onboarding = await AsyncStorage.getItem(
      STORAGE_KEYS.DID_SHOW_ONBOARDING,
    );
    if (onboarding) {
      setLoginRoot();
    } else {
      setOnboardingRoot();
    }
  });
};

export const setDefaultOptions = (mode: COLOR_MODE) => {
  return Navigation.setDefaultOptions({
    bottomTabs: {
      titleDisplayMode: 'alwaysHide',
    },
    popGesture: true,
    statusBar: {
      visible: true,
      style: mode === 'dark' ? 'light' : 'dark',
    },
    topBar: {
      visible: false,
      drawBehind: true,
    },
    animations: {
      setRoot: {
        enabled: true,
        enter: {
          waitForRender: true,
          alpha: {
            from: 0,
            to: 1,
            duration: 300,
          },
          translationX: {
            from: Dimensions.get('window').width,
            to: 0,
            duration: 300,
          },
        },
        exit: {
          alpha: {
            from: 1,
            to: 0,
            duration: 300,
          },
          translationX: {
            from: 0,
            to: -Dimensions.get('window').width,
            duration: 300,
          },
        },
      },
    },
  });
};

Navigation.addOptionProcessor<OptionsTopBar>(
  'topBar',
  (topBar: OptionsTopBar, commandName: CommandName): OptionsTopBar => {
    if (commandName === CommandName.ShowModal) {
      if (!topBar.leftButtons) {
        topBar.leftButtons = [
          {
            id: 'dismissModalButton',
            // icon: assets.topBar.icons.close,
          },
        ];
      }
    }
    return topBar;
  },
);
// Now that each modal has a dismiss button, let's handle the button press event and dismiss the modal when needed.
Navigation.events().registerNavigationButtonPressedListener(
  (event: NavigationButtonPressedEvent) => {
    if (event.buttonId === 'dismissModalButton') {
      Navigation.dismissModal(event.componentId);
    }
  },
);
