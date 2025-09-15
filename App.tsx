import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider } from './components/ThemeContext'; 
import { config } from '@gluestack-ui/config';
import Create_User from './components/Create_User';
import Start from './components/Start';
import Home from './components/Home';
import Login_Admin from './components/Login_Admin';
import Admin_Start from './components/Admin_Start';
import Admin from './components/Admin';
import Login from './components/Login';
import Configuration_user from './components/Configuration_user';
import Create_Admin from './components/Create_Admin';
import CopyRight from './components/CopyRight';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <ThemeProvider>
        <GluestackUIProvider config={config}>
          <Stack.Navigator
            screenOptions={{
              headerStyle: {
                backgroundColor: '#011838',
              },
              headerBackTitleVisible: false,
              headerTitleStyle: {
                color: "white",
                fontWeight: 'bold',
              },
              headerTintColor: '#fff',
              tabBarStyle: {
                backgroundColor: '#011838',
              },
              tabBarActiveTintColor: 'white', 
            }}
          >
            
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Crear" component={Create_User} />
            <Stack.Screen name="Inicio" component={Start} />
            <Stack.Screen name="Crear_Admin" component={Create_Admin} />
            <Stack.Screen name="login_Admin" component={Login_Admin} />
            <Stack.Screen name="Configuración_Admin" component={Admin_Start} />
            <Stack.Screen name="Admin" component={Admin} />
            <Stack.Screen name="Configuración" component={Configuration_user} />
            <Stack.Screen name="Creado_Por" component={CopyRight} />


          </Stack.Navigator>
        </GluestackUIProvider>
      </ThemeProvider>
    </NavigationContainer>
  );
}
