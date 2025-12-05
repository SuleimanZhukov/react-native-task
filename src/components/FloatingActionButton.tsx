import {View, Text, Dimensions} from 'react-native';
import React from 'react';
import {MotiView} from 'moti';
import Button from './Button';
import {BlurView} from '@react-native-community/blur';
import {useThemeContext} from '../hooks/useThemeContext';
import Badge from './Badge';
import Icon from './Icon';
import {setHomeRoot} from '../navigation/roots';
import {showFullScreenModal} from '../utils/functions';

const WIDTH = Dimensions.get('window').width;

interface IFloatingActionButton {
  floatingAnimation: boolean;
  onFloatingButtonPress: () => void;
  onNavigateProfile: () => void;
}

const FloatingActionButton: React.FC<IFloatingActionButton> = ({
  floatingAnimation,
  onFloatingButtonPress,
  onNavigateProfile,
}) => {
  const {colors} = useThemeContext();

  return (
    <View
      style={{
        zIndex: 15,
        position: 'absolute',
        bottom: 20,
        height: WIDTH / 4,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <MotiView
        from={{
          scale: 0,
          opacity: 0,
        }}
        animate={{
          scale: floatingAnimation ? [1.1, 1] : [1.1, 0],
          opacity: floatingAnimation ? 1 : 0,
        }}
        transition={{
          scale: {type: 'spring', damping: 14, stiffness: 250},
          opacity: {type: 'spring', damping: 14, stiffness: 250},
        }}
        style={{
          transform: [{translateY: WIDTH / 2 / 2}],
          position: 'relative',
          alignSelf: 'center',
          zIndex: 5,
          width: WIDTH / 2,
          height: WIDTH / 2,
        }}>
        <BlurView
          blurType="light"
          blurAmount={10}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: WIDTH / 4,
          }}
        />
      </MotiView>
      <Button
        haptic
        onPress={onFloatingButtonPress}
        style={{
          position: 'absolute',
          alignSelf: 'center',
          zIndex: 10,
        }}
        buttonStyle={{
          width: 70,
          height: 70,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        textStyle={{
          fontSize: 30,
          fontWeight: '300',
          textAlign: 'center',
          textAlignVertical: 'center',
        }}
        label="+"
        gradient={[colors.primary.brand, colors.primary.brand]}
      />

      <MotiPressable
        from={{
          translateY: 0,
          opacity: 0,
        }}
        animate={{
          translateY: floatingAnimation ? -100 : 0,
          opacity: floatingAnimation ? 1 : 0,
        }}
        transition={{
          translateY: {type: 'spring', damping: 14, stiffness: 250},
          opacity: {type: 'spring', damping: 14, stiffness: 250},
        }}
        onPress={() => {
          onFloatingButtonPress();
          setHomeRoot();
        }}
        icon="bookmark"
        delay={0}
      />
      <MotiPressable
        from={{
          translateX: 0,
          translateY: 0,
          opacity: 0,
        }}
        animate={{
          translateX: floatingAnimation ? -63 : 0,
          translateY: floatingAnimation ? -63 : 0,
          opacity: floatingAnimation ? 1 : 0,
        }}
        transition={{
          translateX: {type: 'spring', damping: 14, stiffness: 250},
          translateY: {type: 'spring', damping: 14, stiffness: 250},
          opacity: {type: 'spring', damping: 14, stiffness: 250},
        }}
        onPress={() => {
          onFloatingButtonPress();
          setHomeRoot();
        }}
        icon="apps"
        delay={100}
      />
      <MotiPressable
        from={{
          translateX: 0,
          translateY: 0,
          opacity: 0,
        }}
        animate={{
          translateX: floatingAnimation ? 63 : 0,
          translateY: floatingAnimation ? -63 : 0,
          opacity: floatingAnimation ? 1 : 0,
        }}
        transition={{
          translateX: {type: 'spring', damping: 14, stiffness: 250},
          translateY: {type: 'spring', damping: 14, stiffness: 250},
          opacity: {type: 'spring', damping: 14, stiffness: 250},
        }}
        onPress={() => {
          onFloatingButtonPress();
          onNavigateProfile();
        }}
        icon="person"
        delay={150}
      />
      <MotiPressable
        from={{
          translateX: 0,
          translateY: 0,
          opacity: 0,
        }}
        animate={{
          translateX: floatingAnimation ? -63 : 0,
          translateY: floatingAnimation ? 5 : 0,
          opacity: floatingAnimation ? 1 : 0,
        }}
        transition={{
          translateX: {type: 'spring', damping: 14, stiffness: 250},
          translateY: {type: 'spring', damping: 14, stiffness: 250},
          opacity: {type: 'spring', damping: 14, stiffness: 250},
        }}
        onPress={() => {
          onFloatingButtonPress();
          setHomeRoot();
        }}
        icon="home"
        delay={200}
      />
      <MotiPressable
        from={{
          translateX: 0,
          translateY: 0,
          opacity: 0,
        }}
        animate={{
          translateX: floatingAnimation ? 63 : 0,
          translateY: floatingAnimation ? 5 : 0,
          opacity: floatingAnimation ? 1 : 0,
        }}
        transition={{
          translateX: {type: 'spring', damping: 14, stiffness: 250},
          translateY: {type: 'spring', damping: 14, stiffness: 250},
          opacity: {type: 'spring', damping: 14, stiffness: 250},
        }}
        onPress={() => {
          onFloatingButtonPress();
          onNavigateProfile();
        }}
        icon="settings"
        delay={250}
      />
    </View>
  );
};

export default FloatingActionButton;

interface IMotiPressabe {
  icon: string;
  delay: number;
  animate: Object;
  from: Object;
  transition: Object;
  onPress: () => void;
}

const MotiPressable: React.FC<IMotiPressabe> = ({
  icon,
  delay,
  animate,
  from,
  transition,
  onPress,
}) => (
  <MotiView
    style={{
      position: 'absolute',
      alignSelf: 'center',
      width: 'auto',
      height: 'auto',
      zIndex: 9,
    }}
    delay={delay}
    from={from}
    animate={animate}
    transition={transition}>
    <Badge
      haptic
      pressable
      onPress={onPress}
      style={{
        position: 'absolute',
        alignSelf: 'center',
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Icon.Ionicons name={icon} size={24} />
    </Badge>
  </MotiView>
);
