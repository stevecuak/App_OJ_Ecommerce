import { Box, Image, ScrollView, Text } from '@gluestack-ui/themed';
import { View, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

function CopyRight() {
  const { isDarkMode, toggleTheme } = useTheme();


  return (
    <ScrollView>
      <View style={[styles.container, isDarkMode && styles.darkContainer]}>

        <Box borderColor={isDarkMode ? 'cyan' : 'black'} borderWidth={'$1'} p={'$1'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} p={"$5"} margin={"$1.5"} alignItems='center'>
          <Image size="2xl" source={
            require('../assets/images/Josh.jpg')
          }
            borderRadius={150}
            marginBottom={20}
          />
          <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Hernández Duron Josue David</Text>
          <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Número de control: 21151039</Text>
          <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>6to Semestre</Text>


        </Box>

        <Box borderColor={isDarkMode ? 'cyan' : 'black'} borderWidth={'$1'} p={'$1'} borderRadius={'$lg'} style={isDarkMode && styles.darkBox} p={"$5"} margin={"$1.5"} alignItems='center'>
          <Image size="2xl" source={
            require('../assets/images/Oliver.jpg')

          }
            borderRadius={150}
            marginBottom={20}
          />
          <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Castro Montante Oliver Moisés</Text>
          <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>Número de control: 21151074</Text>
          <Text fontSize={'$xl'} color={isDarkMode ? 'white' : 'black'}>6to Semestre</Text>


        </Box>

      </View>
    </ScrollView>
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

export default CopyRight;
