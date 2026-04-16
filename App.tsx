//React Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';

//Ícones
import Ionicons from '@expo/vector-icons/Ionicons';

//Importação da Fonte
import { useFonts, Quintessential_400Regular } from "@expo-google-fonts/quintessential"

//Menu SOBRE
import TelaSobre from "./telas/Sobre"

//MENU - BOTTOM TABS
const Tab = createBottomTabNavigator();

function Menu(){
  return <Tab.Navigator
            screenOptions={({route})=>({
              tabBarIcon:({focused, color, size})=>{
                let iconName: any;

                if(route.name==="Sobre"){
                  iconName = focused ? 'paw' : 'paw-outline';
                }else if(route.name==="Produtos"){
                  iconName = focused ? 'bag' : 'bag-outline';
                }else if(route.name==="Perfil"){
                  iconName = focused ? 'person' : 'person-outline';
                }
                return <Ionicons name={iconName} size={size} color={color}/>
              },
              headerShown: false,
              tabBarActiveTintColor: 'purple',
              tabBarInactiveTintColor: 'gray',
            })}
          >
            <Tab.Screen name="Sobre" component={TelaSobre}/>
            <Tab.Screen name="Produtos" component={TelaSobre}/>
            <Tab.Screen name="Perfil" component={TelaSobre}/>
        </Tab.Navigator>
}

export default function App() {

  //Carrega a fonte
  const [fonteCarregada] = useFonts({"FontePadrao": Quintessential_400Regular});

  //Verifica se a fonte foi carregada
  if(!fonteCarregada){
    return <View />
  }

  return <NavigationContainer>
            <Menu />
        </NavigationContainer>
  
}
