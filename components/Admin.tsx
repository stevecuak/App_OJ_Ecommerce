import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';
import * as SQLite from 'expo-sqlite';
import { Box, FormControl, FormControlLabel, FormControlLabelText, Input, InputField } from '@gluestack-ui/themed';
import { useTheme } from './ThemeContext';

const db = SQLite.openDatabase('OJECOMMERCE.db');

function Admin() {
  const [userId, setUserId] = useState('');
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [showProductList, setShowProductList] = useState(false);
  const [showUserList, setShowUserList] = useState(false);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    db.transaction(tx => {
      tx.executeSql('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT);');
    }, error => console.log('Error en la transacción', error));
    fetchProducts();
    fetchUsers();
  }, []);

  const deleteUser = () => {
    if (!userId) {
      Toast.show({
        type: 'error',
        text1: 'ID no válido',
        text2: 'Por favor, ingresa un ID válido para eliminar el usuario',
        visibilityTime: 5000
      });
      return;
    }

    db.transaction(tx => {
      tx.executeSql('DELETE FROM users WHERE id = ?;', [userId], (_, { rowsAffected }) => {
        if (rowsAffected > 0) {
          Toast.show({
            type: 'success',
            text1: 'Usuario eliminado',
            text2: 'El usuario ha sido eliminado correctamente',
            visibilityTime: 5000
          });
          setUserId('');
        } else {
          Toast.show({
            type: 'error',
            text1: 'Usuario no encontrado',
            text2: 'No se encontró ningún usuario con ese ID',
            visibilityTime: 5000
          });
        }
      });
    }, error => console.log('Error en la transacción', error));
  };

  const fetchProducts = () => {
    db.transaction(tx => {
      tx.executeSql('SELECT * FROM product;', [], (_, { rows }) => {
        const productList = [];
        for (let i = 0; i < rows.length; i++) {
          productList.push(rows.item(i));
        }
        setProducts(productList);
      });
    }, error => console.log('Error en la transacción', error));
  };

  const fetchUsers = () => {
    db.transaction(tx => {
      tx.executeSql('SELECT * FROM users;', [], (_, { rows }) => {
        const userList = [];
        for (let i = 0; i < rows.length; i++) {
          userList.push(rows.item(i));
        }
        setUsers(userList);
      });
    }, error => console.log('Error en la transacción', error));
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Box borderWidth={'$1'} p={'$1'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} marginTop={"$24"} alignItems='center' borderColor={isDarkMode ? 'cyan' : 'black'} p="$5">
        <Text style={[styles.title, isDarkMode && styles.darkTitle]} p={'$4'}>Crear Administrador</Text>
        <FormControl size={"lg"} isDisabled={false} isRequired={true}>
          <FormControlLabel>
            <FormControlLabelText style={[styles.title, isDarkMode && styles.darkTitle]}>Eliminar Usuario</FormControlLabelText>
          </FormControlLabel>
          <Input>
            <InputField type="text" placeholder="Ingrese ID" onChangeText={setUserId} style={{ color: isDarkMode ? 'white' : 'black' }}
            />
          </Input>
          <TouchableOpacity style={[styles.button, isDarkMode && styles.darkButton]} bgColor='#8B0000' onPress={deleteUser}>
            <Text style={styles.buttonText}>Eliminar</Text>
          </TouchableOpacity>
          <Toast style={{ zIndex: 9999 }} ref={(ref) => Toast.setRef(ref)} />
        </FormControl>
      </Box>

      <Button title={showProductList ? "Ocultar Registros de Productos" : "Mostrar Registros de Productos"} onPress={() => setShowProductList(!showProductList)} />

      {showProductList && (
        <>
          <Text style={[styles.title, isDarkMode && styles.darkTitle]}>Registros de Productos</Text>
          <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.productItem}>
                <Text style={styles.productText, styles.title, isDarkMode && styles.darkTitle}>Nombre: {item.name}</Text>
                <Text style={styles.productText, styles.title, isDarkMode && styles.darkTitle}>Precio: ${item.price}</Text>
                <Text style={styles.productText, styles.title, isDarkMode && styles.darkTitle}>Descripción: {item.description}</Text>
              </View>
            )}
          />
        </>
      )}

      <Button title={showUserList ? "Ocultar Registros de Usuarios" : "Mostrar Registros de Usuarios"} onPress={() => setShowUserList(!showUserList)} />

      {showUserList && (
        <>
          <Text style={[styles.title, isDarkMode && styles.darkTitle]}>Registros de Usuarios</Text>
          <FlatList
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.userItem}>
                <Text style={styles.userText, styles.title, isDarkMode && styles.darkTitle}>ID: {item.id}</Text>
                <Text style={styles.userText, styles.title, isDarkMode && styles.darkTitle}>Nombre: {item.email}</Text>
                <Text style={styles.userText, styles.title, isDarkMode && styles.darkTitle}>Contraseña: {item.password}</Text>
              </View>
            )}
          />
        </>
      )}
    </View>
  );
}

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
    color: '#FFF',
  },
  button: {
    backgroundColor: '#8B0000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 20,
  },
  darkButton: {
    backgroundColor: '#8B0000',
  },
  buttonText: {
    fontSize: 18,
    color: '#FFF',
  },
  productItem: {
    marginBottom: 20,
  },
  productText: {
    fontSize: 16,
    color: '#000',
  },
  userItem: {
    marginBottom: 20,
  },

  box: {
    borderColor: '#1E90FF',
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#171717',
    marginTop: 16,
    alignItems: 'center',
  },
  userText: {
    fontSize: 16,
    color: '#000',
  },
});

export default Admin;
