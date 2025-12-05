import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Badge from './Badge';
import {setProfileRoot} from '../navigation/roots';
import Icon from './Icon';
import {showFullScreenModal} from '../utils/functions';
import {Screens} from '../navigation/screens';

const HomeHeader: React.FC = () => {
  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    setUsername('Suleiman');
  }, [username]);

  const onUserPress = () => {
    showFullScreenModal({
      componentName: Screens.Profile,
      passProps: {},
    });
  };

  const onBellPress = () => {
    // Todo: notifications
  };

  return (
    <View style={styles.container}>
      <Text style={styles.username}>{`Hello, ${username}`}</Text>

      <View style={styles.rightSide}>
        <Badge onPress={onBellPress} pressable={true} style={styles.badge}>
          <Icon.FontAwesome5 size={20} name="bell" />
        </Badge>

        <Badge onPress={onUserPress} pressable={true} style={styles.badge}>
          <Icon.Feather size={20} name="user" />
        </Badge>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  badge: {
    width: 35,
    marginVertical: 10,
    padding: 7,
  },
  username: {
    fontSize: 20,
    fontWeight: '600',
  },
  rightSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
});

export default HomeHeader;
