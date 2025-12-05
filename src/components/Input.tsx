import React, {useState} from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Icon from './Icon';
import {useThemeContext} from '../hooks/useThemeContext';

interface IInput {
  value: string;
  icon?: string;
  placeholder: string;
  hide?: boolean;
  search?: boolean;
  style?: ViewStyle;
  onChangeText: (value: string) => void;
  onFilterPress?: () => void;
}

const Input: React.FC<IInput> = ({
  value,
  icon = '',
  placeholder,
  hide = false,
  search = false,
  style,
  onChangeText,
  onFilterPress = () => {},
}) => {
  const {colors} = useThemeContext();

  const [focus, setFocus] = useState<boolean>(false);
  const [hidden, setHidden] = useState<boolean>(hide);

  const handleFocus = () => {
    setFocus(!focus);
  };

  const handleEyePress = () => {
    setHidden(!hidden);
  };

  return (
    <View
      style={[
        styles.container,
        focus && {
          borderColor: colors.primary.brand,
          borderWidth: 1,
        },
        style,
      ]}>
      <View style={styles.body}>
        <Icon.Octicons name={icon} size={20} color="gray" />
        <TextInput
          onFocus={handleFocus}
          onBlur={handleFocus}
          value={value}
          placeholder={placeholder}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
        />
      </View>
      {search ? (
        <TouchableOpacity style={styles.filter} onPress={onFilterPress}>
          <Icon.Octicons name="filter" size={15} color="gray" />
        </TouchableOpacity>
      ) : null}
      {hide ? (
        <TouchableOpacity onPress={handleEyePress}>
          <Icon.Feather
            name={hidden ? 'eye' : 'eye-off'}
            size={20}
            color="gray"
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flexDirection: 'row',
    minHeight: 50,
    width: '100%',
    overflow: 'hidden',
    padding: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    fontSize: 14,
    color: 'white',
  },
  filter: {
    position: 'absolute',
    end: 0,
    borderWidth: 1,
    borderRadius: 30,
    borderColor: 'orange',
    padding: 15,
  },
});

export default Input;
