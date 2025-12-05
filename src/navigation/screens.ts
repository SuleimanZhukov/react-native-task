import React from 'react';
import {Navigation} from 'react-native-navigation';
import SplashScreen from '../screens/Splash';
import Onboarding from '../screens/Onboarding';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Home from '../screens/Home';
import Profile from '../screens/Profile';
import Course from '../screens/Course';
import CourseDetails from '../screens/CourseDetails';
import OnboardingDescription from '../screens/OnboardingDescription';
import MyCourses from '../screens/MyCourses';
import Learning from '../screens/Learning';
import PaymentMethod from '../screens/PaymentMethod';
import Search from '../screens/Search';
import SubscriptionPlans from '../screens/SubscriptionPlans';
import Success from '../components/Success';
import ScreenWrapper from '../HOC/ScreenWrapper';

export enum Screens {
  SplashScreen = 'SplashScreen',
  Onboarding = 'Onboarding',
  Login = 'Login',
  Register = 'Register',
  Home = 'Home',
  Profile = 'Profile',
  Course = 'Course',
  CourseDetails = 'CourseDetails',
  OnboardingDescription = 'OnboardingDescription',
  MyCourses = 'MyCourses',
  PaymentMethod = 'PaymentMethod',
  Search = 'Search',
  Learning = 'Learning',
  SubscriptionPlans = 'SubscriptionPlans',
  Success = 'Success',
}

export const registerScreen = (name: string, component: React.FC<any>) => {
  Navigation.registerComponent(
    name,
    () => props => ScreenWrapper(props, component),
    () => component,
  );
};

export default function loadScreens() {
  registerScreen(Screens.SplashScreen, SplashScreen);
  registerScreen(Screens.Onboarding, Onboarding);
  registerScreen(Screens.OnboardingDescription, OnboardingDescription);
  registerScreen(Screens.Login, Login);
  registerScreen(Screens.Register, Register);
  registerScreen(Screens.Home, Home);
  registerScreen(Screens.Profile, Profile);
  registerScreen(Screens.Course, Course);
  registerScreen(Screens.CourseDetails, CourseDetails);
  registerScreen(Screens.MyCourses, MyCourses);
  registerScreen(Screens.Learning, Learning);
  registerScreen(Screens.PaymentMethod, PaymentMethod);
  registerScreen(Screens.Search, Search);
  registerScreen(Screens.SubscriptionPlans, SubscriptionPlans);
  registerScreen(Screens.Success, Success);
}
