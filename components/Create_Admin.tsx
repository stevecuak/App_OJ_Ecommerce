import { Text } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { FormControl, FormControlLabel, FormControlLabelText, FormControlHelper, FormControlHelperText, FormControlError, FormControlErrorIcon, FormControlErrorText, Input, InputField, Button, ButtonText, Box } from '@gluestack-ui/themed';
import * as SQLite from 'expo-sqlite';
import Toast from 'react-native-toast-message';
import { View, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from './ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const db = SQLite.openDatabase('OJECOMMERCE.db');

interface Admin {
  id: number;
  email: string;
  password: string;
}

function Create_Admin() {
  const [emailAdmin, setEmailAdmin] = useState('');
  const [password, setPassword] = useState('');
  const [adminIdToDelete, setAdminIdToDelete] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [Users, setUsers] = useState<Admin[]>([]);
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    db.transaction(tx => {
      tx.executeSql('CREATE TABLE admin (id INTEGER PRIMARY KEY AUTOINCREMENT ,  email TEXT ,password TEXT);');
    }, error => console.log('Error en la transaccion', error));
    fetchAdmin();
  }, []);
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const addAdmin = () => {
    if (password.length < 6) {
      console.log('Error: La contraseña debe tener al menos 6 caracteres');
      Toast.show({
        type: 'error',
        text1: 'Error al agregar administrador',
        text2: 'La contraseña debe tener al menos 6 caracteres',
        visibilityTime: 10000
      });
      return;
    }
    if (!emailAdmin.includes("@")) {
      console.log('Error: El correo electrónico es incorrecto');
      Toast.show({
        type: 'error',
        text1: 'Error al agregar administrador',
        text2: 'El correo electrónico es invalido',
        visibilityTime: 10000
      });
      return;
    }


    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM admin WHERE email = ?;',
        [emailAdmin],
        (_, { rows }) => {
          if (rows.length > 0) {
            console.log('Error: El administrador ya existe');
            Toast.show({
              type: 'error',
              text1: 'Error al agregar administrador',
              text2: 'El correo ya existe, por favor elige otro correo',
              visibilityTime: 10000
            });
          } else {
            tx.executeSql('SELECT MAX(id) as maxId FROM admin;', [], (_, { rows }) => {
              const maxId = rows.item(0).maxId || 0;
              const newId = maxId + 1;

              tx.executeSql(
                'INSERT INTO admin (id, email, password) VALUES (?,?,?);',
                [newId, emailAdmin, password],
                () => {
                  console.log('Administrador agregado correctamente');
                  tx.executeSql('UPDATE admin SET id = id + 1 WHERE id > ?;', [newId], () => {
                    console.log('IDs actualizados correctamente');
                    Toast.show({
                      type: 'success',
                      text1: 'Administrador agregado',
                      text2: 'El administrador ha sido agregado correctamente',
                      visibilityTime: 10000
                    });
                  }, error => console.log('Error al actualizar IDs', error));
                },
                error => console.log('Error al agregar administrador', error)
              );
            });
          }
        },
        error => console.log('Error al verificar administrador', error)
      );
    }, error => console.log('Error en la transacción', error));
  };

  const fetchAdmin = () => {
    db.transaction(tx => {
      tx.executeSql("SELECT * FROM admin", [], (_, {
        rows
      }) => {
        console.log(rows);
        const userList: Admin[] = [];
        for (let i = 0; i < rows.length; i++) {
          userList.push((rows.item(i) as Admin));
          console.log(rows);
        }
        setUsers(userList);
      });
    });
  };


  const deleteAdminById = () => {
    if (!adminIdToDelete) {
      Toast.show({
        type: 'error',
        text1: 'ID no válido',
        text2: 'Por favor, ingresa un ID válido para eliminar el administrador',
        visibilityTime: 5000
      });
      return;
    }

    db.transaction(tx => {
      tx.executeSql('DELETE FROM admin WHERE id = ?;', [adminIdToDelete], (_, { rowsAffected }) => {
        if (rowsAffected > 0) {
          Toast.show({
            type: 'success',
            text1: 'Administrador eliminado',
            text2: 'Se ha eliminado correctamente el Administrador',
            visibilityTime: 5000
          });
          fetchAdmin();
          setAdminIdToDelete('');
        } else {
          Toast.show({
            type: 'error',
            text1: 'Error al eliminar',
            text2: 'No se encontró ningún administrador con ese ID',
            visibilityTime: 5000
          });
        }
      });
    }, error => console.log('Error en la transacción', error));
  };

  const statusBarStyle = isDarkMode ? 'light-content' : 'dark-content';
  const statusBarBackgroundColor = isDarkMode ? '#000' : '#fff';

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Box borderWidth={'$1'} p={'$1'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} marginTop={"$1"} alignItems='center' borderColor={isDarkMode ? 'cyan' : 'black'} p={"$5"}>
        <StatusBar barStyle={statusBarStyle} backgroundColor={statusBarBackgroundColor} />
        <Text fontSize={'$2xl'} color={isDarkMode ? 'white' : 'black'} p={'$4'}>Crear Administrador</Text>
        <FormControl size={"lg"} isDisabled={false} isRequired={true}>
          <FormControlLabel>
            <FormControlLabelText fontSize={'$lg'} color={isDarkMode ? 'white' : 'black'}>Administrador</FormControlLabelText>
          </FormControlLabel>
          <Input>
            <InputField type="text" placeholder="Admin" onChangeText={value => setEmailAdmin(value)} style={{ color: isDarkMode ? 'white' : 'black' }}
            />
          </Input>
          <FormControlError>
            <FormControlErrorIcon />
            <FormControlErrorText>Agrega tu administrador</FormControlErrorText>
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
              <FormControlHelperText>Ingresa una contraseña con 6 o más caracteres.</FormControlHelperText>
            </FormControlHelper>
            <Button action={"primary"} variant={"solid"} bgColor='#002851' size={"lg"} marginTop={20} onPress={addAdmin}>
              <ButtonText>Registrarse</ButtonText>
              <Box marginTop={-800} marginRight={100}>
                <Toast />
              </Box>
            </Button>
          </FormControl>
        </FormControl>
      </Box>

      <Box borderWidth={'$1'} p={'$1'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} marginTop={20} alignItems='center' borderColor={isDarkMode ? 'cyan' : 'black'} p={"$5"}>

        <Text fontSize={'$2xl'} color={isDarkMode ? 'white' : 'black'} p={'$4'}>Eliminar Administrador</Text>
        <FormControl size={"lg"} isDisabled={false} isRequired={true}>
          <FormControlLabel>
            <FormControlLabelText fontSize={'$lg'} color={isDarkMode ? 'white' : 'black'}>ID del Administrador</FormControlLabelText>
          </FormControlLabel>
          <Input>
            <InputField type="text" placeholder="Ingrese ID" onChangeText={value => setAdminIdToDelete(value)} style={{ color: isDarkMode ? 'white' : 'black' }}
            />
          </Input>
          <Button action={"primary"} variant={"solid"} bgColor='#8B0000' size={"lg"} marginTop={20} onPress={deleteAdminById}>
            <ButtonText>Eliminar Administrador</ButtonText>
          </Button>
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

export default Create_Admin;
