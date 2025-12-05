import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Container from '../components/Container';
import HomeHeader from '../components/HomeHeader';
import ImageCard from '../components/ImageCard';
import Input from '../components/Input';
import PressableText from '../components/PressableText';
import {push, showFullScreenModal} from '../utils/functions';
import {Screens} from '../navigation/screens';
import Badge from '../components/Badge';
import {useState} from 'react';
import Button from '../components/Button';
import {BlurView} from '@react-native-community/blur';
import {useThemeContext} from '../hooks/useThemeContext';
import {MotiView} from 'moti';
import FloatingActionButton from '../components/FloatingActionButton';

const Home = (props: any) => {
  const {colors} = useThemeContext();
  const [tagSelected, setTagSelected] = useState<string>('');
  const [floatingAnimation, setFloatingAnimation] = useState<boolean>(false);
  const tags = ['UI & UX', 'Animation', 'Graphic Design'];

  const onCoursePress = (id: string) => {
    push({
      rootId: props.componentId,
      targetName: Screens.CourseDetails,
      passProps: {
        courseId: id,
      },
    });
  };

  const onSearch = () => {
    push({
      rootId: props.componentId,
      targetName: Screens.Search,
    });
  };

  const onTagPress = (tag: string) => {
    setTagSelected(tag);
  };

  const onFloatingButtonPress = () => {
    setFloatingAnimation(!floatingAnimation);
  };

  return (
    <Container style={styles.container}>
      <HomeHeader />
      <FloatingActionButton
        floatingAnimation={floatingAnimation}
        onFloatingButtonPress={onFloatingButtonPress}
        onNavigateProfile={() => {
          showFullScreenModal({
            componentName: Screens.Profile,
          });
        }}
      />

      <ScrollView style={styles.scrollViewContainer}>
        <View style={styles.padding}>
          <Text style={styles.learnText}>Let's Learn</Text>
          <Text style={styles.somethingNew}>Something New</Text>

          <Input
            style={{borderRadius: 50, borderWidth: 0, marginBottom: 20}}
            value=""
            placeholder="Search Course"
            icon="search"
            hide={false}
            search={true}
            onChangeText={console.log}
            onFilterPress={onSearch}
          />

          <ScrollView horizontal contentContainerStyle={styles.badges}>
            {tags.map(item => (
              <Badge
                key={`home-tags-${item}`}
                onPress={() => onTagPress(item)}
                pressable
                style={{
                  ...styles.badge,
                  backgroundColor:
                    tagSelected === item ? colors.primary.secondary : 'white',
                }}>
                <Text
                  style={{
                    ...styles.badgeText,
                    color: tagSelected === item ? 'white' : 'black',
                  }}>
                  {item}
                </Text>
              </Badge>
            ))}
          </ScrollView>

          <View style={styles.coursesTitle}>
            <Text style={styles.title}>Trending Courses</Text>
            <PressableText
              style={{color: colors.primary.brand, fontWeight: '600'}}
              text="See All"
              onPress={console.log}
            />
          </View>
        </View>

        <View style={styles.courses}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item: {id: string; name: string}) => item.id}
            data={[
              {id: '1', name: 'mdf'},
              {id: '2', name: 'bla'},
            ]}
            renderItem={({item}) => (
              <View
                key={`trending-courses-${item.id}`}
                style={styles.courseItemContainer}>
                <ImageCard
                  style={{width: 200}}
                  onPress={() => onCoursePress(item.id)}
                />
              </View>
            )}
          />
        </View>

        <View style={[styles.padding, styles.coursesTitle]}>
          <Text style={styles.title}>Popular Courses</Text>
          <PressableText
            style={{color: colors.primary.brand, fontWeight: '600'}}
            text="See All"
            onPress={console.log}
          />
        </View>

        <View style={[styles.courses, {marginBottom: 40}]}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item: {id: string; name: string}) => item.id}
            data={[
              {id: '1', name: 'mdf'},
              {id: '2', name: 'bla'},
            ]}
            renderItem={({item}) => (
              <View
                key={`trending-courses-${item.id}`}
                style={styles.courseItemContainer}>
                <ImageCard style={{width: 200}} onPress={console.log} />
              </View>
            )}
          />
        </View>
      </ScrollView>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  scrollViewContainer: {
    flexGrow: 1,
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
    marginEnd: 20,
  },
  badges: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingBottom: 10,
    gap: 10,
  },
  badge: {
    width: 'auto',
    padding: 7,
    paddingHorizontal: 14,
  },
  badgeText: {
    fontWeight: '500',
  },
});

export default Home;
