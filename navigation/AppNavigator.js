
import React from 'react';


import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import RepairDetailScreen from '../screens/RepairDetailScreen';
import ARGuideScreen from '../screens/ARGuideScreen';
import SearchScreen from '../screens/SearchScreen';
import VideoGuideScreen from '../screens/VideoGuideScreen';
import CameraScanScreen from '../screens/CameraScanScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="RepairDetails" component={RepairDetailScreen} />
      <Stack.Screen name="ARGuide" component={ARGuideScreen} />
      <Stack.Screen name="VideoGuide" component={VideoGuideScreen} />
      <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Search Repairs' }} />
     <Stack.Screen name="Repairs" component={RepairDetailScreen} options={{ title: 'Repairs' }} />
      <Stack.Screen name="CameraScan" component={CameraScanScreen} options={{ title: 'Scan Machine Info' }} />
     

    </Stack.Navigator>
  );
}
