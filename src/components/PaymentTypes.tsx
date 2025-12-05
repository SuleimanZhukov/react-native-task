import React from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  ScrollView,
  ImageSourcePropType,
} from 'react-native';
import Icon from './Icon';

interface IPaymentTypes {
  selected: string;
  setSelected: (value: string) => void;
}

const PaymentTypes = ({selected, setSelected}: IPaymentTypes) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <RadioButton
        selected={selected}
        setSelected={setSelected}
        tag="visa"
        icon={require('../assets/images/visa.png')}
        iconSize={50}
      />
      <RadioButton
        selected={selected}
        setSelected={setSelected}
        tag="paypal"
        icon={require('../assets/images/paypal.png')}
        iconSize={90}
      />
      <RadioButton
        selected={selected}
        setSelected={setSelected}
        tag="gpay"
        icon={require('../assets/images/google_pay.png')}
        iconSize={60}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 25,
  },
  type: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  circle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 3,
  },
});

export default PaymentTypes;

interface IPaymentType {
  selected: string;
  tag: string;
  icon: ImageSourcePropType;
  iconSize: number;
  setSelected: (value: string) => void;
}

const RadioButton: React.FC<IPaymentType> = ({
  selected,
  tag,
  icon,
  iconSize,
  setSelected,
}) => (
  <Pressable style={styles.type} onPress={() => setSelected(tag)}>
    <View
      style={{
        ...styles.circle,
        borderColor: selected === tag ? '#193b54' : 'darkgray',
      }}
    />
    <Icon.Custom source={icon} size={iconSize} />
  </Pressable>
);
