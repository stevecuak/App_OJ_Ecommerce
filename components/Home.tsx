import { Box, Button, Image, Link, LinkText, Text } from '@gluestack-ui/themed';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './ThemeContext';
import { View, StyleSheet } from 'react-native';

function Home() {
  const navigation = useNavigation();
  const { isDarkMode } = useTheme();

  return (

    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Box borderColor={isDarkMode ? 'cyan' : 'black'} borderWidth={'$1'} p={'$5'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} marginTop={"$10"} alignItems='center'>
        <Text fontSize={'$3xl'} color={isDarkMode ? 'white' : 'black'} p={'$4'}> Bienvenidos</Text>
         <Image size="2xl" source={
            require('../assets/images/OJ-COMMERCE.png')
          }
            borderRadius={150}
            marginBottom={20}
          />
        <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Usuarios</Text>
        <Button
          backgroundColor="#011838"
          color="white"
          marginTop={10}
          alignSelf='center'
          width={200}
          onPress={() => navigation.navigate("Login")}
        >
          <AntDesign name="user" size={24} color="white" />
          <Text color='white' marginLeft={5}>Iniciar Sesión</Text>
        </Button>


        <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Administradores</Text>
        <Button
          backgroundColor="#011838"
          color="white"
          marginTop={10}
          alignSelf='center'
          width={200}
          onPress={() => navigation.navigate("login_Admin")}
        >
          <MaterialIcons name="admin-panel-settings" size={24} color="white" />
          <Text color='white' marginLeft={5}>Iniciar Sesión</Text>
        </Button>
        <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Configuración</Text>

        <Button
          backgroundColor="#011838"
          color="white"
          marginTop={10}
          alignSelf='center'
          width={200}
          m={"$1.5"}
          onPress={() => navigation.navigate("Configuración")}
        >
          <Ionicons name="settings" size={24} color={"white"} />
          <Text color='white' marginLeft={5}>Configuración</Text>
        </Button>
      </Box>
      <Link marginTop={'$2.5'} alignSelf='center' onPress={() => navigation.navigate('Creado_Por')}>
        <LinkText color={isDarkMode ? 'white' : 'black'}>
          Derechos de copyright
        </LinkText>
      </Link>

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

export default Home;
