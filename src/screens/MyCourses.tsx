import {FlatList, StyleSheet, View} from 'react-native';
import Container from '../components/Container';
import Header from '../components/Header';
import MyCourseCard from '../components/MyCourseCard';
import {Screens} from '../navigation/screens';
import {pop, push} from '../utils/functions';

const MyCourses = (props: any) => {
  const onCoursePress = (id: string) => {
    push({
      rootId: props.componentId,
      targetName: Screens.CourseDetails,
      passProps: {
        courseId: id,
      },
    });
  };

  const onBackPress = () => {
    pop(props.componentId);
  };

  return (
    <Container>
      <Header title="My Courses" onBackPress={onBackPress} />

      <FlatList
        keyExtractor={(item: {id: string; name: string}) => item.id}
        data={[
          {id: '1', name: 'mdf'},
          {id: '2', name: 'bla'},
        ]}
        renderItem={({item}) => (
          <View
            key={`trending-courses-${item.id}`}
            style={styles.courseItemContainer}>
            <MyCourseCard onPress={() => onCoursePress(item.id)} />
          </View>
        )}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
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

export default MyCourses;
