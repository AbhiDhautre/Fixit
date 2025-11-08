import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';

const CameraScanScreen = () => {
  const [permission, setPermission] = useState(false);
  const device = useCameraDevice('back');
  // const device = devices.back;

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setPermission(status === 'authorized');
    })();
  }, []);

  if (!device) return <Text>Loading Camera... {''+device}</Text>;
  //if (!permission) return <Text>No camera permission</Text>;

  return (
    <View style={styles.container}>
      <Camera style={StyleSheet.absoluteFill} device={device} isActive={true} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default CameraScanScreen;
