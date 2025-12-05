import React from 'react';
import {Pressable, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Details from './Details';
import Icon from './Icon';
import {useThemeContext} from '../hooks/useThemeContext';

interface IMyCourseCard {
  style?: ViewStyle;
  onPress: () => void;
}

const MyCourseCard: React.FC<IMyCourseCard> = ({style, onPress}) => {
  const {colors} = useThemeContext();

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.progress}>
        <Text style={styles.smallText}>Your progress</Text>
        <View style={styles.precentage}>
          <Text style={(styles.bigText, {color: colors.primary.brand})}>
            75% to complete
          </Text>
          <View style={styles.mins}>
            <Icon.SimpleLineIcons size={10} name="clock" color="gray" />
            <Text style={styles.smallText}>39min</Text>
          </View>
        </View>
        <View
          style={[
            styles.progressBar,
            {backgroundColor: colors.primary.secondary},
          ]}></View>
      </View>

      <View style={styles.details}>
        <View style={styles.textDetails}>
          <Text style={styles.title}>Introduction to Programming</Text>
          <View style={styles.authorContainer}>
            <Text style={styles.author}>By:</Text>
            <Text
              style={[
                styles.author,
                styles.name,
                {color: colors.primary.brand},
              ]}>
              John Smith
            </Text>
          </View>

          <Details
            fontSize={14}
            iconSize={18}
            style={{marginTop: 10}}
            leftSide="48 Lessons"
            rightSide="2hr 45min"
          />
        </View>

        <View style={styles.imageContainer}>
          <View style={styles.image} />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 30,
    height: 'auto',
    width: '100%',
    overflow: 'hidden',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  textDetails: {
    width: '60%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
  },
  authorContainer: {
    flexDirection: 'row',
    marginTop: 2,
    gap: 5,
  },
  author: {
    fontSize: 13,
    fontWeight: '400',
  },
  name: {
    fontWeight: '600',
  },
  imageContainer: {
    position: 'relative',
    width: 'auto',
    height: 'auto',
  },
  image: {
    height: 80,
    width: 100,
    backgroundColor: 'orange',
    borderRadius: 30,
    overflow: 'hidden',
  },
  priceBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    margin: 10,
    paddingVertical: 7,
    paddingHorizontal: 15,
  },
  price: {
    fontWeight: '600',
    fontSize: 12,
  },
  iconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    margin: 10,
    padding: 7,
  },
  progress: {
    marginBottom: 20,
  },
  smallText: {
    fontSize: 10,
    color: 'gray',
  },
  bigText: {
    fontSize: 18,
    fontWeight: '700',
  },
  mins: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  precentage: {
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  progressBar: {
    height: 12,
    width: '100%',
    borderRadius: 10,
  },
});

export default MyCourseCard;
