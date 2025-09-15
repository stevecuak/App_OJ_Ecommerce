import React from 'react';
import { View, Switch, Text, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from './ThemeContext';

const Configuration_user: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  const statusBarStyle = isDarkMode ? 'light-content' : 'dark-content';
  const statusBarBackgroundColor = isDarkMode ? '#000' : '#fff';

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <StatusBar
        barStyle={statusBarStyle}
        backgroundColor={statusBarBackgroundColor}
      />
      <Text style={[styles.text, isDarkMode && styles.darkText]}>
        Tema: {isDarkMode ? 'Oscuro' : 'Claro'}
      </Text>
      <Switch
        value={isDarkMode}
        onValueChange={toggleTheme}
        trackColor={{ false: '#767577', true: '#81b0ff' }}
        thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
      />
      {/* Otros componentes de configuración aquí */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  darkContainer: {
    backgroundColor: '#000',
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
    color: '#000',
  },
  darkText: {
    color: '#fff',
  },
});

export default Configuration_user;
