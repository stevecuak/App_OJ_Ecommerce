import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Modal, TouchableOpacity, TextInput, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from './ThemeContext';

const Cart = ({ route }) => {
  const { isDarkMode } = useTheme();
  const { cartItems, totalPrice } = route.params ?? {};
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [showPaymentDetailsModal, setShowPaymentDetailsModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expirationDate: '',
    cvv: '',
    nameOnCard: '',
    email: '',
    address: '',
  });
  const [paymentDetailsError, setPaymentDetailsError] = useState(false);

  const navigation = useNavigation();

  const handlePayment = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSelection = (method) => {
    setSelectedPaymentMethod(method);
    setShowPaymentModal(false);
    setShowPaymentDetailsModal(true);
  };

  const handleConfirmPayment = () => {
    const requiredFields = ['cardNumber', 'expirationDate', 'cvv', 'nameOnCard', 'email', 'address'];
    const isValid = requiredFields.every(field => paymentDetails[field].trim() !== '');
    if (isValid) {
      console.log('Detalles del pago:', paymentDetails);
      setShowPaymentDetailsModal(false);
      const order = {
        id: Math.floor(Math.random() * 10000),
        cartItems,
        totalPrice,
        paymentDetails,
      };
      navigation.navigate('Cuenta', { orders: [order] });
    } else {
      setPaymentDetailsError(true);
    }
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.title, isDarkMode && styles.darkText]}>Carrito de Compras</Text>
      {cartItems && cartItems.length === 0 ? (
        <Text style={[styles.cartEmpty, isDarkMode && styles.darkText]}>Carrito vacío</Text>
      ) : (
        <>
          {cartItems && cartItems.map((item) => (
            <View key={item.id} style={[styles.cartItemContainer, isDarkMode && styles.darkText]}>
              <Image source={{ uri: item.image }} style={styles.cartItemImage} />
              <View style={styles.cartItemDetails}>
                <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>{item.name}</Text>
                <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Precio: ${item.price}</Text>
                <Text style={[styles.cartItem, isDarkMode && styles.darkText]}>Cantidad: {item.quantity}</Text>
              </View>
            </View>
          ))}
          <Text style={[styles.total, isDarkMode && styles.darkText]}>Total: ${totalPrice}</Text>
          {cartItems && cartItems.length > 0 && (
            <Button title="Proceder al Pago" onPress={handlePayment} />
          )}
        </>
      )}

      <Modal visible={showPaymentModal} transparent={true} animationType="slide">
        <View style={styles.paymentModalContainer}>
          <View style={[styles.paymentModal, isDarkMode && styles.darkContainer]}>
            <Text style={[styles.paymentTitle, isDarkMode && styles.darkText]}>Selecciona un método de pago</Text>
            <TouchableOpacity
              style={[styles.paymentButton, isDarkMode && styles.darkButton]}
              onPress={() => handlePaymentSelection('tarjeta')}>
              <Text style={[styles.paymentButtonText, isDarkMode && styles.darkButtonText]}>Tarjeta de Crédito/Débito</Text>
            </TouchableOpacity>
            <Button title="Cancelar" onPress={() => setShowPaymentModal(false)} />
          </View>
        </View>
      </Modal>

      <Modal visible={showPaymentDetailsModal} transparent={true} animationType="slide">
        <View style={styles.paymentDetailsModalContainer}>
          <View style={[styles.paymentDetailsModal, isDarkMode && styles.darkContainer]}>
            <Text style={[styles.paymentDetailsTitle, isDarkMode && styles.darkText]}>Detalles de Pago</Text>
            {selectedPaymentMethod === 'tarjeta' && (
              <>
                <TextInput
                  style={[styles.input, isDarkMode && styles.darkText]}
                  placeholderTextColor={isDarkMode ? '#fff' : '#888'}
                  placeholder="Número de Tarjeta"
                  value={paymentDetails.cardNumber}
                  onChangeText={(text) => setPaymentDetails({ ...paymentDetails, cardNumber: text })}
                />
                <TextInput
                  style={[styles.input, isDarkMode && styles.darkText]}
                  placeholderTextColor={isDarkMode ? '#fff' : '#888'}
                  placeholder="Fecha de Expiración"
                  value={paymentDetails.expirationDate}
                  onChangeText={(text) => setPaymentDetails({ ...paymentDetails, expirationDate: text })}
                />
                <TextInput
                  style={[styles.input, isDarkMode && styles.darkText]}
                  placeholderTextColor={isDarkMode ? '#fff' : '#888'}
                  placeholder="CVV"
                  value={paymentDetails.cvv}
                  onChangeText={(text) => setPaymentDetails({ ...paymentDetails, cvv: text })}
                />
                <TextInput
                  style={[styles.input, isDarkMode && styles.darkText]}
                  placeholderTextColor={isDarkMode ? '#fff' : '#888'}
                  placeholder="Nombre en la Tarjeta"
                  value={paymentDetails.nameOnCard}
                  onChangeText={(text) => setPaymentDetails({ ...paymentDetails, nameOnCard: text })}
                />
              </>
            )}
            <TextInput
              style={[styles.input, isDarkMode && styles.darkText]}
              placeholderTextColor={isDarkMode ? '#fff' : '#888'}
              placeholder="Correo Electrónico"
              value={paymentDetails.email}
              onChangeText={(text) => setPaymentDetails({ ...paymentDetails, email: text })}
            />
            <TextInput
              style={[styles.input, isDarkMode && styles.darkText]}
              placeholderTextColor={isDarkMode ? '#fff' : '#888'}
              placeholder="Dirección"
              value={paymentDetails.address}
              onChangeText={(text) => setPaymentDetails({ ...paymentDetails, address: text })}
            />
            {paymentDetailsError && (
              <Text style={[styles.errorText, isDarkMode && styles.darkText]}>Todos los campos son obligatorios</Text>
            )}
            <Button title="Confirmar Pago" onPress={handleConfirmPayment} />
            <Button title="Cancelar" onPress={() => setShowPaymentDetailsModal(false)} />
          </View>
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
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  darkText: {
    color: '#fff',
  },

  cartEmpty: {
    fontSize: 16,
    marginBottom: 10,
  },
  cartItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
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
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  paymentModalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  paymentModal: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  paymentButton: {
    width: '100%',
    padding: 15,
    backgroundColor: '#007bff',
    borderRadius: 5,
    marginBottom: 10,
    alignItems: 'center',
  },
  paymentButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  paymentDetailsModalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  paymentDetailsModal: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
  },
  paymentDetailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
});

export default Cart;
