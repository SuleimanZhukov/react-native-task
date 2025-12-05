import {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import Container from '../components/Container';
import Header from '../components/Header';
import ProfileItem from '../components/ProfileItem';
import {dismissModal, push} from '../utils/functions';
import {Screens} from '../navigation/screens';
import Icon from '../components/Icon';
import {useThemeContext} from '../hooks/useThemeContext';

const Profile = (props: any) => {
  const {colors} = useThemeContext();
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  useEffect(() => {
    setUsername('Suleiman Zhukov');
    setEmail('suleimanzhukov@gmail.com');
  }, [username]);

  const onMyCoursesPress = () => {
    push({
      rootId: props.componentId,
      targetName: Screens.MyCourses,
    });
  };

  const onSubscriptionsPress = () => {
    push({
      rootId: props.componentId,
      targetName: Screens.SubscriptionPlans,
    });
  };

  const onBackPress = () => {
    dismissModal(props.componentId);
  };

  return (
    <Container>
      <Header title="Profile" onBackPress={onBackPress} />

      <ScrollView contentContainerStyle={styles.container}>
        <ProfileItem style={styles.userProfile}>
          <View
            style={[
              styles.userAvatar,
              {backgroundColor: colors.primary.brand},
            ]}>
            <Icon.Feather size={20} name="user" color="white" />
          </View>
          <View style={styles.profileDetails}>
            <Text style={styles.username}>{username}</Text>
            <Text style={[styles.email, {color: colors.primary.brand}]}>
              {email}
            </Text>
          </View>
        </ProfileItem>

        <ProfileItem label="Your Current Courses" onPress={onMyCoursesPress} />
        <ProfileItem label="Your History" onPress={console.log} />
        <ProfileItem label="Certification Earned" onPress={console.log} />
        <ProfileItem label="Subscriptions" onPress={onSubscriptionsPress} />
        <ProfileItem label="Settings" onPress={console.log} />
      </ScrollView>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  userProfile: {
    gap: 15,
    justifyContent: 'flex-start',
    marginBottom: 40,
  },
  userAvatar: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileDetails: {
    gap: 5,
  },
  username: {
    fontWeight: '600',
    fontSize: 16,
  },
  email: {
    fontSize: 14,
  },
});

export default Profile;
