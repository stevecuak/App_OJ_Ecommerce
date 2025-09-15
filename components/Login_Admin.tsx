import { Text } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { FormControl, FormControlLabel, FormControlLabelText, FormControlHelper, FormControlHelperText, FormControlError, FormControlErrorIcon, FormControlErrorText, Input, InputField, Button, ButtonText, Box } from '@gluestack-ui/themed';
import { useNavigation } from '@react-navigation/native';
import * as SQLite from 'expo-sqlite';
import Toast from 'react-native-toast-message';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

const db = SQLite.openDatabase('OJECOMMERCE.db');

const Login_Admin = () => {
  const navigation = useNavigation();
  const [emailAdmin, setEmailAdmin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { isDarkMode } = useTheme();

  useEffect(() => {
    db.transaction(tx => {
      tx.executeSql('CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, password TEXT);');
    }, error => console.log('Error en la transacción', error));
  }, []);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const login_valid = () => {
    db.transaction(tx => {
      tx.executeSql('SELECT * FROM admin WHERE email = ? AND password = ?;', [emailAdmin, password], (_, {
        rows
      }) => {
        if (rows.length > 0) {
          console.log('Inicio de sesión exitoso');
          const admin = rows.item(0);
          Toast.show({
            type: 'success',
            text1: 'Inicio de sesión exitoso',
            text2: `¡Bienvenido, ${admin.email}!`,
            visibilityTime: 10000
          });
          navigation.navigate("Configuración_Admin");
        } else {
          console.log('Credenciales incorrectas');
          Toast.show({
            type: 'error',
            text1: 'Inicio de sesión fallido',
            text2: 'Por favor verifica tu Usuario y contraseña',
            visibilityTime: 10000
          });
          navigation.navigate("Configuración_Admin");
        }
      });
    }, error => console.log('Error en la transacción', error));
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Box borderColor={isDarkMode ? 'cyan' : 'black'} borderWidth={'$1'} p={'$5'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} marginTop={"$20"} alignItems='center'>

        <Text fontSize={'$2xl'} color={isDarkMode ? 'white' : 'black'} p={'$4'}>
          Bienvenidos
        </Text>

        <FormControl size={'lg'} isDisabled={false} isRequired={true}>
          <FormControlLabel>
            <FormControlLabelText color={isDarkMode ? 'white' : 'black'}>
              Usuario
            </FormControlLabelText>
          </FormControlLabel>
          <Input>
            <InputField
              type='text'
              placeholder='Usuario'
              onChangeText={value => setEmailAdmin(value)}
              style={{ color: isDarkMode ? 'white' : 'black' }}
            />
          </Input>
          <FormControlError>
            <FormControlErrorIcon />
            <FormControlErrorText>
              Agrega tu usuario
            </FormControlErrorText>
          </FormControlError>

          <FormControl size={'lg'} isDisabled={false} isRequired={true}>
            <FormControlLabel>
              <FormControlLabelText color={isDarkMode ? 'white' : 'black'}>
                Contraseña
              </FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField
                type={showPassword ? 'text' : 'password'}
                placeholder='Contraseña'
                onChangeText={value => setPassword(value)}
                style={{ color: isDarkMode ? 'white' : 'black' }}
              />
              <Ionicons
                name={showPassword ? 'eye-off' : 'eye'}
                size={24}
                color={isDarkMode ? 'white' : 'black'}
                onPress={toggleShowPassword}
              />
            </Input>
            <FormControlHelper>
              <FormControlHelperText color={isDarkMode ? 'white' : 'black'}>
                Ingresa tu contraseña por favor.
              </FormControlHelperText>
            </FormControlHelper>
          </FormControl>
        </FormControl>

        <Button
          action={'primary'}
          variant={'solid'}
          size={'lg'}
          isDisabled={false}
          marginTop={'$5'}
          bgColor='#002851'
          onPress={login_valid}
        >
          <ButtonText color='white'>
            Iniciar
          </ButtonText>
          <Box marginTop={-800} marginRight={100}>
            <Toast />
          </Box>
        </Button>




      </Box>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  darkContainer: {
    backgroundColor: '#000',
  },
  darkBox: {
    backgroundColor: '#171717',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  darkTitle: {
    color: '#fff',
  },
  empty: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    color: '#000',
  },
  darkText: {
    color: '#fff',
  },
  orderItem: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
  },
  darkOrderItem: {
    backgroundColor: '#333',
  },
  orderText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  cartItem: {
    marginTop: 5,
    color: '#000',
  },
  darkCartItem: {
    color: '#fff',
  },
  itemText: {
    color: '#000',
  },
});


export default Login_Admin;