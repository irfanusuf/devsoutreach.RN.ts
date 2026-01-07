
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './screens/Home';
import Camera from './screens/Camera';
import SignUp from './screens/Signup';
import Snake from './screens/Snake';
import Login from './screens/SignIn';



export type RootStackParamList = {
  Home: undefined;
  Snake: undefined;
  Camera: undefined;
  SignUp: undefined;
  Login : undefined
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <NavigationContainer>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Stack.Navigator initialRouteName="SignUp">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Snake" component={Snake} />
        <Stack.Screen name="Camera" component={Camera} />
        <Stack.Screen name="SignUp" component={SignUp} />
         <Stack.Screen name="Login" component={Login} />
      </Stack.Navigator>
    </NavigationContainer>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
