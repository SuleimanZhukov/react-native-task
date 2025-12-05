import {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import Container from '../components/Container';
import Header from '../components/Header';
import Badge from '../components/Badge';
import CourseDetailsCard, {
  ICourseDetailsCard,
} from '../components/CourseDetailsCard';
import {Screens} from '../navigation/screens';
import {pop, push} from '../utils/functions';
import {useThemeContext} from '../hooks/useThemeContext';

interface ICourseDetailsItem {
  id: string;
  name: string;
  lessons: number;
  chapters: number;
  duration: string;
}

const CourseDetails = (props: any) => {
  const {colors} = useThemeContext();
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData([
      {
        id: '1',
        name: 'Design Foundations',
        lessons: 32,
        chapters: 18,
        duration: '12h 10min',
      },
      {
        id: '2',
        name: 'User Research & Analysis',
        lessons: 40,
        chapters: 22,
        duration: '15h 30min',
      },
      {
        id: '3',
        name: 'Wireframing & Low-Fidelity Design',
        lessons: 28,
        chapters: 14,
        duration: '10h 20min',
      },
      {
        id: '4',
        name: 'Advanced Prototyping',
        lessons: 48,
        chapters: 25,
        duration: '24h 45min',
      },
      {
        id: '5',
        name: 'UI Design Systems & Components',
        lessons: 52,
        chapters: 27,
        duration: '21h 15min',
      },
      {
        id: '6',
        name: 'Usability Testing & Optimization',
        lessons: 36,
        chapters: 20,
        duration: '14h 50min',
      },
    ]);
  }, []);

  const onLessonPress = () => {
    push({
      rootId: props.componentId,
      targetName: Screens.Course,
    });
  };

  const onBackPress = () => {
    pop(props.componentId);
  };

  return (
    <Container>
      <Header title="Course Details" onBackPress={onBackPress} />

      <Text>Course 1</Text>
      <Text style={styles.bigText}>UI & UX Design Basics</Text>
      <Text style={styles.description}>
        Ul refers to the screens, buttons, toggles, icons, and other visual
        effects.
      </Text>

      <View style={styles.badges}>
        <Badge
          style={{...styles.badge, backgroundColor: colors.primary.secondary}}>
          <Text style={styles.badgeText}>16 Courses</Text>
        </Badge>
        <Badge
          style={{
            ...styles.badge,
            backgroundColor: colors.primary.yellow,
          }}>
          <Text style={styles.badgeText}>235+ Lessons</Text>
        </Badge>
      </View>

      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={(item: ICourseDetailsItem) => item.id}
        data={data}
        renderItem={({item}) => (
          <View
            key={`trending-courses-${item.id}`}
            style={styles.courseItemContainer}>
            <CourseDetailsCard
              name={item.name}
              lessons={item.lessons}
              chapters={item.chapters}
              duration={item.duration}
              onPress={onLessonPress}
            />
          </View>
        )}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
  bigText: {
    fontSize: 24,
    fontWeight: '600',
  },
  description: {
    fontWeight: '300',
  },
  badges: {
    marginVertical: 15,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
  },
  badge: {
    width: 'auto',
    marginVertical: 10,
    padding: 7,
    paddingHorizontal: 14,
  },
  badgeText: {
    color: 'white',
    fontWeight: '600',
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

export default CourseDetails;
