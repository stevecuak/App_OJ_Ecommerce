import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, StyleSheet, Image, Modal, TouchableOpacity } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from './ThemeContext';
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('OJECOMMERCE.db');

const Products = () => {
  const { isDarkMode } = useTheme();
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showCart, setShowCart] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [fullImageUri, setFullImageUri] = useState('');
  const navigation = useNavigation();

  const createProductTableWithRecords = () => {
    db.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS product (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, price REAL, image TEXT, description TEXT);',
        [],
        (tx, results) => {
          console.log('Tabla de productos creada con éxito');
          products.forEach(product => {
            tx.executeSql(
              'SELECT * FROM product WHERE name = ?',
              [product.name],
              (_, { rows }) => {
                if (rows.length === 0) {
                  tx.executeSql(
                    'INSERT INTO product (name, price, image, description) VALUES (?, ?, ?, ?)',
                    [product.name, product.price, product.image, product.description],
                    (tx, results) => {
                      console.log(`Registro insertado para ${product.name}`);
                    },
                    error => {
                      console.log(`Error al insertar el registro para ${product.name}`, error);
                    }
                  );
                } else {
                  console.log(`El producto ${product.name} ya existe en la base de datos`);
                }
              },
              error => {
                console.log(`Error al verificar la existencia del producto ${product.name}`, error);
              }
            );
          });
        },
        error => {
          console.log('Error al crear la tabla de productos', error);
        }
      );
    });
  };

  const products = [
    { id: 1, name: 'AMD Ryzen 9', price: 5800, image: 'https://ddtech.mx/assets/uploads/5262a4646f7e3e378c491342ad83a378.jpg', description: 'Procesador AMD Ryzen 9 7950X / Socket AM5 / 4.5GHz / 16 núcleos 32 hilos.' },
    { id: 2, name: 'Teclado y Mouse', price: 179, image: 'https://m.media-amazon.com/images/I/71ALEa86ikL.__AC_SX300_SY300_QL70_ML2_.jpg', description: 'Kit Teclado y Mouse, Sebami Teclado con tecla ñ, Teclado Gamer con Cable, Kit Teclado y Mouse, Teclado y Ratón con Retroiluminación RGB .' },
    { id: 3, name: 'Mouse Logitech', price: 300, image: 'https://m.media-amazon.com/images/I/61mpMH5TzkL.__AC_SX300_SY300_QL70_ML2_.jpg', description: 'Logitech G502 Hero Mouse Gaming con Cable, Sensor Hero 25K, LIGHTSYNC RGB, Peso Ajustable, 11 Botones programables, Memoria integrada - Negro.' },
    { id: 4, name: 'MSI Gaming ', price: 5755, image: 'https://m.media-amazon.com/images/I/71t1ClD2EtL._AC_SX522_.jpg', description: 'Tarjeta gráfica GeForce RTX 4060, 8 GB GDRR6, 128-bit, HDMI/DP, NVLink, con Ventilador Torx 4.0, Tarjeta gráfica con Arquitectura Ada Lovelace (RTX 4060 Ventus 2X Color Negro 8G OC).' },
  ];

  useEffect(() => {
    createProductTableWithRecords();
  }, []);

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
      setCartItems([...cartItems]);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    setTotalPrice(totalPrice + product.price);
  };

  const removeFromCart = (productId) => {
    let updatedCart = cartItems.map(item => {
      if (item.id === productId && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }).filter(item => item.quantity > 0);

    const deletedItem = cartItems.find(item => item.id === productId);
    setCartItems(updatedCart);
    if (deletedItem) {
      if (deletedItem.quantity === 1) {
        setCartItems(cartItems.filter(item => item.id !== productId));
      }
      setTotalPrice(totalPrice - deletedItem.price);
    }
  };

  const toggleCart = () => {
    setShowCart(!showCart);
  };

  const showFullImage = (uri) => {
    setFullImageUri(uri);
    setShowImageModal(true);
  };

  const closeFullImage = () => {
    setShowImageModal(false);
    setFullImageUri('');
  };

  const handlePagar = () => {
    navigation.navigate('Carrito', { cartItems, totalPrice });
  };

  const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.title, isDarkMode && styles.darkText]}>Componentes para Computadoras</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <TouchableOpacity onPress={() => showFullImage(item.image)}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
            </TouchableOpacity>
            <View style={styles.productInfo}>
              <Text style={[styles.productName, isDarkMode && styles.darkText]}>{item.name}</Text>
              <Text style={[styles.productPrice, isDarkMode && styles.darkText]}>Precio: ${item.price}</Text>
              <Text style={[styles.productDescription, isDarkMode && styles.darkText]}>{item.description}</Text>
              <Button title="Añadir al Carrito" onPress={() => addToCart(item)} />
            </View>
          </View>
        )}
      />
      <Button
        title={`Mostrar Carrito (${getCartItemCount()})`}
        onPress={toggleCart}
        icon={() => <Entypo name={showCart ? "chevron-up" : "chevron-down"} size={24} color={isDarkMode ? "#fff" : "#002851"} />}
      />
      {showCart && (
        <View style={[styles.cartContainer, isDarkMode && styles.darkContainer]}>
          <Text style={[styles.cartTitle, isDarkMode && styles.darkText]}>Carrito de Compras</Text>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={[styles.cartItemContainer, isDarkMode && styles.darkText]}>
                <Image source={{ uri: item.image }} style={styles.cartItemImage} />
                <View style={styles.cartItemDetails}>
                  <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>{item.name} - ${item.price} - Cantidad: {item.quantity}</Text>
                  <Button title="Eliminar" onPress={() => removeFromCart(item.id)} />
                </View>
              </View>
            )}
          />
          <Text style={[styles.total, isDarkMode && styles.darkText]}>Total: ${totalPrice}</Text>
          <Button title="Pagar" onPress={handlePagar} />
        </View>
      )}
      <Modal visible={showImageModal} transparent={true} onRequestClose={closeFullImage}>
        <View style={styles.fullImageContainer}>
          <Image source={{ uri: fullImageUri }} style={styles.fullImage} resizeMode="contain" />
          <Button title="Cerrar" onPress={closeFullImage} />
        </View>
      </Modal>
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#002851',
  },
  darkText: {
    color: '#fff',
  },
  productItem: {
    flexDirection: 'row',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  productImage: {
    width: 90,
    height: 90,
    marginRight: 10,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#002851',
  },
  productPrice: {
    fontSize: 16,
    marginBottom: 5,
    color: '#007bff',
  },
  productDescription: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
  cartContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginTop: 20,
  },
  cartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#002851',
  },
  cartItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cartItemImage: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  cartItemDetails: {
    flex: 1,
  },
  cartItem: {
    fontSize: 16,
    color: '#002851',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'right',
    color: '#007bff',
  },
  fullImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  fullImage: {
    width: '80%',
    height: '80%',
  },
});

export default Products;
