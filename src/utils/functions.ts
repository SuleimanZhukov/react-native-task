import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import {
  Navigation,
  OptionsModalPresentationStyle,
} from 'react-native-navigation';

interface IPush {
  rootId: string;
  targetName: string;
  options?: Object;
  passProps?: Object;
}

interface IModal {
  componentName: string;
  passProps?: Object;
}

export const enableHaptic = (haptic: boolean) => {
  if (haptic) {
    ReactNativeHapticFeedback.trigger('impactLight', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
  }
};

export const push = ({
  rootId,
  targetName,
  options = {},
  passProps = {},
}: IPush) => {
  return Navigation.push(rootId, {
    component: {
      name: targetName,
      options: {
        ...options,
        popGesture: true,
      },
      passProps: {...passProps},
    },
  });
};

export const showFullScreenModal = ({
  componentName,
  passProps = {},
}: IModal) => {
  return Navigation.showModal({
    stack: {
      children: [
        {
          component: {
            name: componentName,
            passProps,
            options: {
              layout: {},
              modalPresentationStyle:
                OptionsModalPresentationStyle.overCurrentContext,
            },
          },
        },
      ],
    },
  });
};

export const pop = (componentId: string) => {
  return Navigation.pop(componentId);
};

export const dismissModal = (componentId: string) => {
  return Navigation.dismissModal(componentId);
};

export const showSuccessModal = ({componentName, passProps}: IModal) => {
  Navigation.showModal({
    stack: {
      children: [
        {
          component: {
            name: componentName,
            options: {
              modalPresentationStyle:
                OptionsModalPresentationStyle.overCurrentContext,
              layout: {
                backgroundColor: 'transparent',
                componentBackgroundColor: 'transparent',
              },
              animations: {
                showModal: {
                  alpha: {from: 0, to: 1, duration: 50},
                },
              },
            },
          },
        },
      ],
    },
  });
};
