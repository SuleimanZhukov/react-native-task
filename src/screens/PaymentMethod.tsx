import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import Container from '../components/Container';
import Header from '../components/Header';
import Button from '../components/Button';
import Input from '../components/Input';
import {pop, showSuccessModal} from '../utils/functions';
import {Screens} from '../navigation/screens';
import FastImage from 'react-native-fast-image';
import Icon from '../components/Icon';
import PaymentTypes from '../components/PaymentTypes';
import {useState} from 'react';

const PaymentMethod = (props: any) => {
  const [selectedType, setSelectedType] = useState<string>('visa');

  const onProceed = () => {
    showSuccessModal({
      componentName: Screens.Success,
    });
  };

  const onBackPress = () => {
    pop(props.componentId);
  };

  return (
    <Container>
      <Header title="Payment Method" onBackPress={onBackPress} />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Add Payment Method</Text>
          <Text>Provide Your Payment Method Details Below</Text>
        </View>

        <View style={styles.method}>
          <Text style={styles.paymentType}>Payment Type</Text>
          <PaymentTypes selected={selectedType} setSelected={setSelectedType} />
        </View>

        <View style={styles.inputsContainer}>
          <Input
            value={''}
            placeholder="Enter Card Number"
            icon="credit-card"
            onChangeText={console.log}
          />
          <Input
            value={''}
            placeholder="Enter Card Holder Name"
            icon="person"
            onChangeText={console.log}
          />
          <Input
            value={''}
            placeholder="Enter Expiry Date"
            icon="calendar"
            onChangeText={console.log}
          />
          <Input
            value={''}
            placeholder="Enter CVV"
            icon="calendar"
            onChangeText={console.log}
          />
        </View>

        <Button
          style={{marginVertical: 20}}
          buttonStyle={{paddingVertical: 15}}
          label="Proceed to Payment"
          onPress={onProceed}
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
    gap: 10,
    marginVertical: 15,
  },
  headerText: {
    fontSize: 24,
    fontWeight: '500',
  },
  method: {
    marginVertical: 20,
  },
  paymentType: {
    fontSize: 15,
    fontWeight: '500',
    color: 'gray',
  },
  inputsContainer: {
    gap: 20,
  },
});

export default PaymentMethod;
