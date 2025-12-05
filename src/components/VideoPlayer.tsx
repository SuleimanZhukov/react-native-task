import React, {useState} from 'react';
import {
  View,
  Image,
  StyleSheet,
  ImageBackground,
  Pressable,
} from 'react-native';
import Video from 'react-native-video';
import Icon from './Icon';

interface Props {
  videoSource: {uri: string};
  thumbnailSource: {uri: string};
}

const VideoPlayer: React.FC<Props> = ({videoSource, thumbnailSource}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPress = () => {
    setIsPlaying(true);
  };

  return (
    <View style={styles.container}>
      <Video
        source={videoSource}
        style={styles.video}
        paused={!isPlaying}
        resizeMode="cover"
        controls={true}
      />
      {!isPlaying && (
        <ImageBackground
          source={thumbnailSource}
          style={styles.thumbnailContainer}>
          <Pressable onPress={handlePlayPress}>
            <Icon.AntDesign name="play" size={60} color={'white'} />
          </Pressable>
        </ImageBackground>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  thumbnailContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 10,
  },
});

export default VideoPlayer;
