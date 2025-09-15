import { Text } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { FormControl, FormControlLabel, FormControlLabelText, FormControlHelper, FormControlHelperText, FormControlError, FormControlErrorIcon, FormControlErrorText, Input, InputField, Button, ButtonText, Box } from '@gluestack-ui/themed';
import * as SQLite from 'expo-sqlite';
import Toast from 'react-native-toast-message';
import { View, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from './ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const db = SQLite.openDatabase('OJECOMMERCE.db');

interface User {
  id: number;
  email: string;
  password: string;
}

function Create_User() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [Users, setUsers] = useState<User[]>([]);
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    db.transaction(tx => {
      tx.executeSql('CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT , email TEXT ,password TEXT);');
    }, error => console.log('Error en la transaccion', error));
    fetchUsers();
  }, []);
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const addUser = () => {
    if (password.length < 6) {
      console.log('Error: La contraseña debe tener al menos 6 caracteres');
      Toast.show({
        type: 'error',
        text1: 'Error al agregar usuario',
        text2: 'La contraseña debe tener al menos 6 caracteres',
        visibilityTime: 10000
      });
      return;
    }
    if (!email.includes("@")) {
      console.log('Error: El correo electrónico es incorrecto');
      Toast.show({
        type: 'error',
        text1: 'Error al agregar usuario',
        text2: 'El correo electrónico es invalido',
        visibilityTime: 10000
      });
      return;
    }


    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM users WHERE email = ?;',
        [email],
        (_, { rows }) => {
          if (rows.length > 0) {
            console.log('Error: El usuario ya existe');
            Toast.show({
              type: 'error',
              text1: 'Error al agregar usuario',
              text2: 'El correo ya existe, por favor elige otro correo',
              visibilityTime: 10000
            });
          } else {
            tx.executeSql('SELECT MAX(id) as maxId FROM users;', [], (_, { rows }) => {
              const maxId = rows.item(0).maxId || 0;
              const newId = maxId + 1;

              tx.executeSql(
                'INSERT INTO users (id, email, password) VALUES (?,?,?);',
                [newId, email, password],
                () => {
                  console.log('Usuario agregado correctamente');
                  tx.executeSql('UPDATE users SET id = id + 1 WHERE id > ?;', [newId], () => {
                    console.log('IDs actualizados correctamente');
                    Toast.show({
                      type: 'success',
                      text1: 'Usuario agregado',
                      text2: 'El usuario ha sido agregado correctamente',
                      visibilityTime: 10000
                    });
                  }, error => console.log('Error al actualizar IDs', error));
                },
                error => console.log('Error al agregar usuario', error)
              );
            });
          }
        },
        error => console.log('Error al verificar usuario', error)
      );
    }, error => console.log('Error en la transacción', error));
  };

  const fetchUsers = () => {
    db.transaction(tx => {
      tx.executeSql("SELECT * FROM users", [], (_, {
        rows
      }) => {
        console.log(rows);
        const userList: User[] = [];
        for (let i = 0; i < rows.length; i++) {
          userList.push((rows.item(i) as User));
          console.log(rows);
        }
        setUsers(userList);
      });
    });
  };

  const statusBarStyle = isDarkMode ? 'light-content' : 'dark-content';
  const statusBarBackgroundColor = isDarkMode ? '#000' : '#fff';

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Box borderColor={isDarkMode ? 'cyan' : 'black'} borderWidth={'$1'} p={'$5'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} marginTop={"$0"} alignItems='center'>

        <StatusBar
          barStyle={statusBarStyle}
          backgroundColor={statusBarBackgroundColor}
        />
        <Text fontSize={'$2xl'} color={isDarkMode ? 'white' : 'black'} p={'$4'}>Crear usuario</Text>
        <FormControl size={"lg"} isDisabled={false} isRequired={true}>
          <FormControlLabel>
            <FormControlLabelText fontSize={'$lg'} color={isDarkMode ? 'white' : 'black'}>Usuario</FormControlLabelText>
          </FormControlLabel>
          <Input>

            <InputField type="text" placeholder="Usuario" onChangeText={value => setEmail(value)} style={{ color: isDarkMode ? 'white' : 'black' }}
            />

          </Input>
          <FormControlError>
            <FormControlErrorIcon />
            <FormControlErrorText>
              Agrega tu usuario
            </FormControlErrorText>
          </FormControlError>
          <FormControl size={"lg"} isDisabled={false} isRequired={true}>
            <FormControlLabel>
              <FormControlLabelText fontSize={'$lg'} color={isDarkMode ? 'white' : 'black'}>Contraseña</FormControlLabelText>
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
              <FormControlHelperText>
                Ingresa una contraseña con 6 o más caracteres.
              </FormControlHelperText>
            </FormControlHelper>
            <Box>
              <Button action={"primary"} variant={"solid"} bgColor='#002851' size={"lg"} marginTop={20} onPress={addUser}>
                <ButtonText>Registrarse</ButtonText>
                <Box marginTop={-800} marginRight={100}>
                  <Toast />
                </Box>
              </Button>

            </Box>
          </FormControl>
        </FormControl>


      </Box>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  darkBox: {
    backgroundColor: '#171717',
  },
  darkContainer: {
    backgroundColor: '#000',
  },
});

export default Create_User;
