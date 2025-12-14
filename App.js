import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Accueil from './screens/Accueil';
import Details from './screens/Details';
import Profil from './screens/Profil';

  const stack = createNativeStackNavigator();

export default function App() {
  return (
              <NavigationContainer>
                  <stack.Navigator initialRouteName="Accueil">
                      <stack.Screen name="Accueil" component={Accueil}
                      options={{ 
                              title: 'Accueil', 
                              headerStyle: { backgroundColor: '#bf00ffff' }, 
                              headerTintColor: '#ffffffff', 
                                }} 
                      />
                      <stack.Screen name="Details" component={Details}
                       options={{ 
                              title: 'Details ', 
                              headerStyle: { backgroundColor: '#ff00c8ff' }, 
                              headerTintColor: '#fff', 
                                }}   
                      />
                      <stack.Screen name="Profil" component={Profil}
                       options={{ 
                              title: 'Mon Profil ', 
                              headerStyle: { backgroundColor: '#ff0000ff' }, 
                              headerTintColor: '#fff', 
                                }} />  
                  </stack.Navigator>
                  
              </NavigationContainer>
  );
}


