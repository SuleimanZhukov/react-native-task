import React from 'react';
import {Image, ImageSourcePropType, ImageStyle} from 'react-native';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

interface IIcon {
  name: string;
  size?: number;
  color?: string;
  style?: ImageStyle;
}

const Icon = {
  Custom: ({
    source,
    size,
    color,
    style,
  }: {
    source: ImageSourcePropType;
    size?: number;
    color?: string;
    style?: ImageStyle;
  }) => (
    <Image
      source={source}
      resizeMode="contain"
      style={[{height: size, width: size, tintColor: color}, style]}
    />
  ),
  Ionicons: (icon: IIcon) => (
    <Ionicons
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  Octicons: (icon: IIcon) => (
    <Octicons
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  FontAwesome5: (icon: IIcon) => (
    <FontAwesome5
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  MaterialCommunityIcons: (icon: IIcon) => (
    <MaterialCommunityIcons
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  Feather: (icon: IIcon) => (
    <Feather
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  Fontisto: (icon: IIcon) => (
    <Fontisto
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  EvilIcons: (icon: IIcon) => (
    <EvilIcons
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  FontAwesome: (icon: IIcon) => (
    <FontAwesome
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  SimpleLineIcons: (icon: IIcon) => (
    <SimpleLineIcons
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  Entypo: (icon: IIcon) => (
    <Entypo
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  MaterialIcons: (icon: IIcon) => (
    <MaterialIcons
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
  AntDesign: (icon: IIcon) => (
    <AntDesign
      name={icon.name}
      style={icon.style}
      size={icon.size}
      color={icon.color}
    />
  ),
};

export default Icon;
