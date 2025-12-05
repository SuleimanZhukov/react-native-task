import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import Container from '../components/Container';
import Button from '../components/Button';
import Input from '../components/Input';
import PressableText from '../components/PressableText';
import Switch from '../components/Switch';
import {setHomeRoot} from '../navigation/roots';
import {showFullScreenModal} from '../utils/functions';
import {Screens} from '../navigation/screens';
import {useThemeContext} from '../hooks/useThemeContext';

const Login = (props: any) => {
  const {colors} = useThemeContext();

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  const onLoginPress = () => {
    setHomeRoot();
  };

  const onForgotPasswordPress = () => {
    // push => forgotPassword
  };

  const onSignUpPress = () => {
    showFullScreenModal({
      componentName: Screens.Register,
      passProps: {},
    });
  };

  return (
    <Container>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.login, {color: colors.primary.brand}]}>
            Login
          </Text>
          <Text style={styles.description}>Enter your details to log in</Text>
        </View>

        <View style={styles.userDetails}>
          <Input
            value={email}
            placeholder="abc@email.com"
            icon="mail"
            onChangeText={console.log}
          />
          <Input
            value={password}
            hide={true}
            placeholder="Enter your password"
            icon="lock"
            onChangeText={console.log}
          />
          <Button
            label="Login"
            style={{width: '100%'}}
            buttonStyle={{paddingVertical: 12}}
            onPress={onLoginPress}
            haptic
          />
          <View style={styles.options}>
            <Switch
              label="Remember Me"
              onToggle={() => setRememberMe(!rememberMe)}
              value={rememberMe}
            />
            <PressableText
              text="Forgot Password?"
              onPress={onForgotPasswordPress}
            />
          </View>
        </View>

        <Text style={styles.or}>Or</Text>

        <View style={styles.social}>
          <Button
            style={{width: '100%'}}
            textStyle={{fontSize: 16, color: 'black', margin: 5}}
            icon=""
            label="Sign in with Google"
            haptic={true}
            gradient={['#fff', '#fff']}
            icon="google"
            onPress={console.log}
          />
          <Button
            style={{width: '100%'}}
            textStyle={{fontSize: 16, color: 'black', margin: 5}}
            icon=""
            label="Sign in with Apple"
            haptic={true}
            gradient={['#fff', '#fff']}
            icon="apple"
            onPress={console.log}
          />
        </View>

        <View style={styles.signup}>
          <Text>{`Don't have an account?`}</Text>
          <PressableText
            text="Sign Up"
            style={{...styles.signupText, color: colors.primary.brand}}
            onPress={onSignUpPress}
          />
        </View>
      </ScrollView>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: '20%',
    flexGrow: 1,
    alignItems: 'center',
    gap: 40,
  },
  header: {
    alignItems: 'center',
    gap: 10,
  },
  login: {
    fontWeight: '700',
    fontSize: 30,
  },
  description: {
    color: 'gray',
  },
  userDetails: {
    alignItems: 'center',
    width: '100%',
    gap: 25,
  },
  options: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  or: {
    color: 'gray',
  },
  social: {
    alignItems: 'center',
    width: '100%',
    gap: 25,
    flex: 1,
  },
  signup: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: 5,
  },
  signupText: {
    fontWeight: '600',
  },
});

export default Login;
