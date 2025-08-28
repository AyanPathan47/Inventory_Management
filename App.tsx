import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomePage from './components/HomePage';
import AddProduct from './components/AddProduct';
import EditProduct from './components/EditProduct';
import LoginPage from './components/LoginPage';
import { useStore } from './components/Store';

const Stack = createStackNavigator();

function App() {
  const isLoggedIn = useStore((state) => state.isLoggedIn);
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isLoggedIn ? 'home' : 'login'}
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name='login' component={LoginPage} />
        <Stack.Screen name='home' component={HomePage} />
        <Stack.Screen name='addProduct' component={AddProduct} />
        <Stack.Screen name='editProduct' component={EditProduct} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
