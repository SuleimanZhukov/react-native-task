import Container from '../components/Container';
import OnboardingDetails from '../components/OnboardingDetails';
import Button from '../components/Button';
import {STORAGE_KEYS} from '../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {StyleSheet} from 'react-native';
import {setLoginRoot} from '../navigation/roots';

const Learning = () => {
  const handleOnStartPress = () => {
    AsyncStorage.setItem(STORAGE_KEYS.DID_SHOW_ONBOARDING, 'true');
    setLoginRoot();
  };

  return (
    <Container style={styles.container}>
      <OnboardingDetails
        image={require('../assets/images/onboarding_image_1.jpg')}
        firstRow="Ready to dive into"
        secondRow="Learning?"
        description="Access courses on the go, anytime, from anywhere."
      />

      <Button label="Start Learning" onPress={handleOnStartPress} />
    </Container>
  );
};

export default Learning;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'flex-start',
  },
});
