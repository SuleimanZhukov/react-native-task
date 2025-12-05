import {useState} from 'react';
import {ScrollView, StyleSheet, Text} from 'react-native';
import Container from '../components/Container';
import Header from '../components/Header';
import PlanCard from '../components/PlanCard';
import {Screens} from '../navigation/screens';
import {pop, push} from '../utils/functions';

const SubscriptionPlans = (props: any) => {
  const [selected, setSelected] = useState<string>('');

  const onSubscribePress = () => {
    push({
      rootId: props.componentId,
      targetName: Screens.PaymentMethod,
    });
  };

  const onBackPress = () => {
    pop(props.componentId);
  };

  return (
    <Container>
      <Header title="Subscription Plans" onBackPress={onBackPress} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>
          Choose the right plan for your learning journey.
        </Text>

        <PlanCard
          selected={selected === 'basic'}
          name="Basic Plan"
          description="Unlock essential courses and features."
          price="$9.99"
          period="Monthly"
          points={['Access to All Courses', 'Certification on Completion']}
          onPress={() => setSelected('basic')}
          onSubscribePress={onSubscribePress}
        />
        <PlanCard
          selected={selected === 'pro'}
          name="Pro Plan"
          description="Get certificates and offline access."
          price="$14.99"
          period="Monthly"
          points={[
            'Access to All Courses',
            'Certification on Completion',
            'Access to Exclusive Content',
          ]}
          onPress={() => setSelected('pro')}
          onSubscribePress={onSubscribePress}
        />
        <PlanCard
          selected={selected === 'premium'}
          name="Premium Plan"
          description="Exclusive content and VIP support."
          price="$19.99"
          period="Monthly"
          points={[
            'Access to All Courses',
            'Certification on Completion',
            'Offline Access',
            'Premium Support',
            'Access to Exclusive Content',
          ]}
          onPress={() => setSelected('premium')}
          onSubscribePress={onSubscribePress}
        />
      </ScrollView>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: '500',
    marginVertical: 20,
  },
  learnText: {
    fontSize: 45,
    fontWeight: '200',
  },
  somethingNew: {
    fontSize: 45,
    fontWeight: '600',
    marginBottom: 30,
  },
  padding: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  coursesTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
  },
  courses: {
    paddingStart: 20,
  },
  courseItemContainer: {
    marginBottom: 20,
  },
  backButton: {
    width: 35,
    marginVertical: 10,
    padding: 7,
  },
});

export default SubscriptionPlans;
