import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

const Account = ({ route }) => {
  const { isDarkMode } = useTheme();
  const { orders } = route.params ?? { orders: [] };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.title, isDarkMode && styles.darkTitle]}>Historial de Pedidos</Text>
      {orders.length === 0 ? (
        <Text style={[styles.empty, isDarkMode && styles.darkText]}>No hay pedidos realizados.</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={[styles.orderItem, isDarkMode && styles.darkOrderItem]}>
              <Text style={[styles.orderText, isDarkMode && styles.darkText]}>Pedido #{item.id}</Text>
              <Text style={[styles.orderText, isDarkMode && styles.darkText]}>Total: ${item.totalPrice}</Text>
              <FlatList
                data={item.cartItems}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <View style={[styles.cartItem, isDarkMode && styles.darkCartItem]}>
                    <Text style={[styles.itemText, isDarkMode && styles.darkText]}>{item.name} - ${item.price} - Cantidad: {item.quantity}</Text>
                  </View>
                )}
              />
              <Text style={[styles.orderText, isDarkMode && styles.darkText]}>Detalles del Pedido:</Text>
              <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Correo Electrónico: {item.paymentDetails?.email}</Text>
              <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Dirección: {item.paymentDetails?.address}</Text>

              <Text style={[styles.orderText, isDarkMode && styles.darkText]}>Método de Pago:</Text>
              <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Número de Tarjeta: {item.paymentDetails?.cardNumber}</Text>
              <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Fecha de Expiración: {item.paymentDetails?.expirationDate}</Text>
              <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Nombre en la Tarjeta: {item.paymentDetails?.nameOnCard}</Text>

            </View>
          )}
        />
      )}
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

export default Account;
