import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import Container from '../components/Container';
import Button from '../components/Button';
import Input from '../components/Input';
import PressableText from '../components/PressableText';
import {dismissModal, pop} from '../utils/functions';
import {useThemeContext} from '../hooks/useThemeContext';

const Register = (props: any) => {
  const {colors} = useThemeContext();

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  const onSignupPress = () => {
    // Todo
  };

  const onSignInPress = () => {
    dismissModal(props.componentId);
  };

  return (
    <Container>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.signup, {color: colors.primary.brand}]}>
            Sign Up
          </Text>
          <Text style={styles.description}>Enter your details to Sign up</Text>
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
          <Input
            value={password}
            hide={true}
            placeholder="Confirm password"
            icon="lock"
            onChangeText={console.log}
          />
          <Button
            label="Sign Up"
            style={{width: '100%'}}
            buttonStyle={{paddingVertical: 12}}
            onPress={onSignupPress}
            haptic
          />
        </View>

        <View style={styles.signin}>
          <Text>{`Already have an account?`}</Text>
          <PressableText
            text="Sign In"
            style={{...styles.signinText, color: colors.primary.brand}}
            onPress={onSignInPress}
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
  signup: {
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
    flex: 1,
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
  },
  signin: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: 5,
  },
  signinText: {
    fontWeight: '600',
  },
});

export default Register;
