import React, {useMemo} from 'react';
import {LinearGradient} from 'react-native-linear-gradient';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Button from './Button';
import Icon from './Icon';
import {MotiPressable} from 'moti/interactions';
import {MotiView} from 'moti';
import {useThemeContext} from '../hooks/useThemeContext';

interface IPlanCard {
  name: string;
  description: string;
  price: string;
  period: string;
  points: string[];
  style?: ViewStyle;
  selected: boolean;
  onPress: () => void;
  onSubscribePress: () => void;
}

const PlanCard: React.FC<IPlanCard> = ({
  name,
  description,
  price,
  period,
  points,
  style,
  selected = false,
  onPress,
  onSubscribePress,
}) => {
  const {colors} = useThemeContext();

  return (
    <Pressable onPress={onPress}>
      <MotiView
        from={{
          scale: 1,
          opacity: 1,
        }}
        animate={{
          scale: selected ? [0.95, 1.01, 1] : 1,
        }}
        transition={{
          scale: {type: 'spring', damping: 14, stiffness: 250},
        }}>
        <LinearGradient
          colors={
            selected
              ? [colors.primary.brand, colors.primary.secondary]
              : ['#fff', '#fff']
          }
          start={{x: 0.1, y: 0.2}}
          style={[styles.container, style]}>
          <View style={styles.nameAndPrice}>
            <View style={styles.descriptionContainer}>
              <Text
                style={{
                  ...styles.title,
                  color: selected ? 'white' : 'black',
                }}>
                {name}
              </Text>
              <Text
                style={{
                  ...styles.description,
                  color: selected ? 'white' : 'black',
                }}>
                {description}
              </Text>
            </View>
            <View style={styles.numbersContainer}>
              <Text
                style={{
                  ...styles.price,
                  color: selected ? 'white' : 'black',
                }}>
                {price}
              </Text>
              <Text
                style={{
                  ...styles.period,
                  color: selected ? 'white' : 'black',
                }}>
                {period}
              </Text>
            </View>
          </View>

          {selected && (
            <View style={styles.pointsListContainer}>
              <FlatList
                style={styles.pointsList}
                scrollEnabled={false}
                keyExtractor={item => item}
                data={points}
                renderItem={({item}) => (
                  <View style={styles.pointsContainer}>
                    <View style={styles.iconContainer}>
                      <Icon.Feather size={15} name="check" color="#193b54" />
                    </View>
                    <Text
                      style={{
                        ...styles.pointsDetails,
                        color: selected ? 'white' : 'black',
                      }}>
                      {item}
                    </Text>
                  </View>
                )}
              />
              <View pointerEvents="auto">
                <Button
                  style={{marginTop: 15, zIndex: 999}}
                  buttonStyle={{paddingVertical: 12}}
                  textStyle={{color: '#193b54', fontWeight: '600'}}
                  label="Subscribe Now"
                  onPress={onSubscribePress}
                  gradient={['#fff', '#fff']}
                />
              </View>
            </View>
          )}
        </LinearGradient>
      </MotiView>
      {/* </MotiView> */}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    backgroundColor: 'white',
    padding: 15,
    paddingBottom: 20,
    height: 'auto',
    width: '100%',
    overflow: 'hidden',
    borderRadius: 30,
  },
  nameAndPrice: {
    flexDirection: 'row',
  },
  descriptionContainer: {
    flex: 2,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  numbersContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    marginVertical: 5,
  },
  description: {
    fontSize: 12,
    color: 'darkgray',
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
  },
  period: {
    fontSize: 12,
  },
  pointsContainer: {
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    width: 30,
    height: 30,
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointsList: {
    marginTop: 15,
  },
  pointsDetails: {
    fontWeight: '500',
  },
  pointsListContainer: {
    alignItems: 'flex-start',
  },
});

export default PlanCard;
