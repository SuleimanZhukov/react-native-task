import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Badge from './Badge';
import {pop} from '../utils/functions';
import Icon from './Icon';

interface IHeader {
  title: string;
  onBackPress: () => void;
}

const Header: React.FC<IHeader> = ({title, onBackPress}) => {
  const onBellPress = () => {
    // Todo: notifications
  };

  return (
    <View style={styles.container}>
      <Badge onPress={onBackPress} pressable={true} style={styles.badge}>
        <Icon.FontAwesome5 size={20} name="arrow-left" />
      </Badge>

      <Text style={styles.title}>{title}</Text>

      <Badge onPress={onBellPress} pressable={true} style={styles.badge}>
        <Icon.FontAwesome5 size={20} name="bell" />
      </Badge>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  badge: {
    width: 35,
    marginVertical: 10,
    padding: 7,
  },
  title: {
    fontSize: 20,
  },
});

export default Header;
