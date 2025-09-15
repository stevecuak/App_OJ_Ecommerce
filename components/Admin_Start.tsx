import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Entypo } from '@expo/vector-icons';
import Admin from './Admin';
import { ThemeProvider, useTheme } from './ThemeContext';
import Create_Admin from './Create_Admin';

const Tab = createBottomTabNavigator();

const Admin_Start: React.FC = () => {
    const { isDarkMode } = useTheme();

    return (
        <Tab.Navigator screenOptions={{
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
        }}>


            <Tab.Screen
                name="Admin"
                component={Admin}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Entypo name="database" size={24} color={color} />
                    )
                }}
            />

            <Tab.Screen
                name="Crear_Admin"
                component={Create_Admin}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Entypo name="v-card" size={24} color={color} />
                    )
                }} />

        </Tab.Navigator>

    )
};
const App: React.FC = () => (
    <ThemeProvider>
        <Admin_Start />
    </ThemeProvider>
);

export default App;
