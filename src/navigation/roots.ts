import {Navigation} from 'react-native-navigation';
import {Screens} from './screens';
import _ from 'lodash';

export const setHomeRoot = () => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: Screens.Course,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.CourseDetails,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.Search,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.Home,
              passProps: {},
            },
          },
        ],
      },
    },
  });
};

export const setProfileRoot = () => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: Screens.SubscriptionPlans,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.PaymentMethod,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.MyCourses,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.Course,
              passProps: {},
            },
          },
          {
            component: {
              name: Screens.Profile,
              passProps: {},
            },
          },
        ],
      },
    },
  });
};

export const setLoginRoot = () => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: Screens.Register,
            },
          },
          {
            component: {
              name: Screens.Login,
            },
          },
        ],
      },
    },
  });
};

export const showSplashScreen = (onFinish: any) => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: Screens.SplashScreen,
              passProps: {
                onFinish,
              },
            },
          },
        ],
      },
    },
  });
};

export const setOnboardingRoot = (passProps = {}) => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: Screens.OnboardingDescription,
            },
          },
          {
            component: {
              name: Screens.Learning,
            },
          },
          {
            component: {
              name: Screens.Onboarding,
              ...(!_.isNull(passProps) ? {passProps} : {}),
            },
          },
        ],
      },
    },
  });
};
