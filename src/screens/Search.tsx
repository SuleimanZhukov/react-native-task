import {FlatList, StyleSheet, View} from 'react-native';
import Container from '../components/Container';
import Header from '../components/Header';
import ImageCard from '../components/ImageCard';
import Input from '../components/Input';
import {pop, push} from '../utils/functions';
import {Screens} from '../navigation/screens';

const Search = (props: any) => {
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
      <Header title="Search" onBackPress={onBackPress} />

      <Input
        style={{borderRadius: 50, borderWidth: 0, marginBottom: 20}}
        value=""
        placeholder="Search Course"
        icon="search"
        onChangeText={console.log}
      />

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
            <ImageCard onPress={() => onCoursePress(item.id)} />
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

export default Search;
