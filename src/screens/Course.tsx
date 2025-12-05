import {
  Dimensions,
  FlatList,
  // Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Container from '../components/Container';
import Badge from '../components/Badge';
import Details from '../components/Details';
import Friends from '../components/Friends';
import WeekItem from '../components/WeekItem';
import Icon from '../components/Icon';
import {pop} from '../utils/functions';
import VideoPlayer from '../components/VideoPlayer';

const WIDTH = Dimensions.get('window').width;

const Course = (props: any) => {
  const insets = useSafeAreaInsets();

  const videoSource =
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  const thumbnail = `https://picsum.photos/${WIDTH}/220`;

  const onBackPress = () => {
    pop(props.componentId);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{marginTop: insets.top}}
      contentContainerStyle={styles.container}>
      <Badge onPress={onBackPress} pressable={true} style={styles.backButton}>
        <Icon.FontAwesome5 size={20} name="arrow-left" />
      </Badge>
      <View style={styles.contentContainer}>
        <VideoPlayer
          videoSource={{uri: videoSource}}
          thumbnailSource={{uri: thumbnail}}
        />
      </View>

      <Container style={{paddingTop: 20}}>
        <Details leftSide="48 lessons" rightSide="25 Chapters" />

        <Text style={styles.title}>UI & UX Design Basics</Text>

        <Friends
          images={[
            require('../assets/images/friend_image_01.png'),
            require('../assets/images/friend_image_02.png'),
            require('../assets/images/friend_image_03.png'),
            require('../assets/images/friend_image_04.png'),
            require('../assets/images/friend_image_03.png'),
            require('../assets/images/friend_image_02.png'),
          ]}
        />

        <Text style={styles.descriptionTitle}>Description</Text>
        <Text>
          A UI UX designer is a professional who identifies new opportunities to
          create better user experiences. Aesthetically pleasing branding
          strategies help them effectively reach more customers. They also
          ensure that the end-to-end journey with their products or services
          meets desired outcomes.
        </Text>

        <FlatList
          style={styles.weeksList}
          scrollEnabled={false}
          keyExtractor={(item: any) => item.id}
          data={[
            {id: '1', weeks: [1, 2], name: 'Introduction to UI/UX Design'},
            {id: '2', weeks: [3, 4], name: 'User Research and analysis'},
            {id: '3', weeks: [5, 6], name: 'Introduction to UI/UX Design'},
          ]}
          renderItem={({item}) => (
            <WeekItem weeks={item.weeks} label={item.name} />
          )}
        />
      </Container>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  backButton: {
    position: 'absolute',
    top: 15,
    start: 20,
    width: 35,
    padding: 7,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 5,
  },
  friends: {
    width: '100%',
    height: 50,
    backgroundColor: 'red',
    marginBottom: 10,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 10,
  },
  contentContainer: {
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  },
  video: {
    width: '100%',
    height: 220,
  },
  controlsContainer: {
    position: 'absolute',
  },
  weeksList: {
    marginVertical: 10,
  },
});

export default Course;
