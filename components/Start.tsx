import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Cart from './Cart';
import Account from './Account';
import Products from './Products';
import { Entypo } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { ThemeProvider, useTheme } from './ThemeContext';

const Tab = createBottomTabNavigator();

const Start: React.FC = () => {
  const { isDarkMode } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: isDarkMode ? '#81b0ff' : '#002851',
        tabBarStyle: {
          backgroundColor: isDarkMode ? '#000' : '#fff',
        },
        headerStyle: {
          backgroundColor: isDarkMode ? '#000' : '#002851',
        },
        headerTitleStyle: {
          color: isDarkMode ? '#fff' : '#000',
        },
        headerTintColor: isDarkMode ? '#fff' : '#000',
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Productos"
        component={Products}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="laptop" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Carrito"
        component={Cart}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="shopping-cart" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Cuenta"
        component={Account}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="account-circle" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const App: React.FC = () => (
  <ThemeProvider>
    <Start />
  </ThemeProvider>
);

export default App;
