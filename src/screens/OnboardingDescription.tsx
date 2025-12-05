import Container from '../components/Container';
import OnboardingDetails from '../components/OnboardingDetails';
import CarouselButtons from '../components/CarouselButtons';
import {useEffect, useRef, useState} from 'react';
import {Dimensions, FlatList, StyleSheet} from 'react-native';
import {OnboardingItem} from './Onboarding';
import {Screens} from '../navigation/screens';
import {push} from '../utils/functions';

const SCREEN_WIDTH = Dimensions.get('window').width;

const OnboardingDescription = (props: any) => {
  const data = props.onboardingData;
  const _onboarding = JSON.parse(data as string);

  const [onboardingData] = useState<OnboardingItem[]>(_onboarding);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const flatListRef = useRef<FlatList>(null);

  const onNextPressed = () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({
        animated: true,
        index: nextIndex,
      });
      setCurrentIndex(nextIndex);
    } else {
      onSkipPressed();
    }
  };

  const onSkipPressed = () => {
    push({
      rootId: props.componentId,
      targetName: Screens.Learning,
    });
  };

  return (
    <Container style={styles.container}>
      <FlatList
        ref={flatListRef}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.secondRow}
        data={onboardingData}
        renderItem={({item}) => (
          <OnboardingDetails
            image={item.image}
            firstRow={item.firstRow}
            secondRow={item.secondRow}
            description={item.description}
          />
        )}
        getItemLayout={(data, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />

      <CarouselButtons
        index={currentIndex}
        onPressNext={onNextPressed}
        onPressSkip={onSkipPressed}
      />
    </Container>
  );
};

export default OnboardingDescription;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'flex-start',
  },
});
