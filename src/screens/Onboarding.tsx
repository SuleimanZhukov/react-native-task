import {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import Container from '../components/Container';
import OnboardingDetails from '../components/OnboardingDetails';
import Button from '../components/Button';
import {Screens} from '../navigation/screens';
import {push} from '../utils/functions';

export type OnboardingItem = {
  image: string;
  firstRow: string;
  secondRow: string;
  description: string;
};

const Onboarding = (props: any) => {
  const [onboardingData, setOnboardingData] = useState<OnboardingItem[]>([]);

  const handleOnStartPress = () => {
    const serializedData = JSON.stringify(onboardingData);

    push({
      rootId: props.componentId,
      targetName: Screens.OnboardingDescription,
      passProps: {
        onboardingData: serializedData,
      },
    });
  };

  useEffect(() => {
    setOnboardingData([
      {
        image: require('../assets/images/onboarding_image_1.jpg'),
        firstRow: 'Explore wide range of',
        secondRow: 'IT courses',
        description: 'From coding to cybersecurity, we have it all!',
      },
      {
        image: require('../assets/images/onboarding_image_1.jpg'),
        firstRow: 'Learn on your own',
        secondRow: 'Schedule',
        description: 'Access courses on the go, anytime, from anywhere.',
      },
    ]);
  }, []);

  return (
    <Container style={styles.container}>
      <OnboardingDetails
        image={require('../assets/images/onboarding_image_1.jpg')}
        firstRow="Welcome to"
        secondRow="Salford"
        description="Unlock the best IT courses for your career growth."
      />

      {onboardingData.length ? (
        <Button label="Get Started" onPress={handleOnStartPress} />
      ) : null}
    </Container>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'flex-start',
  },
});
