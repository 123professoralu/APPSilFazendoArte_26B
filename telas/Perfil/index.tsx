import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState} from 'react';
import { Button, TouchableOpacity, View, TextInput, Alert} from 'react-native';
import { Card } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';

import styles from './estilosPerfil'
import TextoPadrao from '../../componentes/Texto'

export default function Index() {
  
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission?.granted) {
    //As permissões de acesso a câmera ainda não foram dadas.
    return (
      <View style={styles.container}>
        <TextoPadrao estiloEspecifico={styles.message}>Precisamos da sua autorização para exibir a câmera.</TextoPadrao>
        <Button onPress={requestPermission} title="Permitir" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return <View style={styles.container}>
            <CameraView style={styles.camera} facing={facing}>
              <View style={styles.cameraContainer}>
                <TouchableOpacity style={styles.cameraVirarBotao} onPress={toggleCameraFacing}>
                    <Ionicons name="reload" size={30} color="purple"/>
                </TouchableOpacity>
              </View>
            </CameraView>
            <View style={styles.card}>
              <Card style={styles.formContainer} > 
                <Card.Content>
                  <TextoPadrao estiloEspecifico={styles.text}>Nome completo</TextoPadrao>
                  <TextInput style={styles.input} id="nome" />
                  <TextoPadrao estiloEspecifico={styles.text}>E-mail</TextoPadrao>
                  <TextInput style={styles.input} id="email" />
                  <TextoPadrao estiloEspecifico={styles.text}>WhatsApp</TextoPadrao>
                  <TextInput style={styles.input} id="whatsapp" keyboardType='numeric' />
                </Card.Content>
              </Card>
              <Card.Actions>
                <TouchableOpacity style={styles.botao} onPress={()=>Alert.alert('Dados salvos com sucesso.')}>
                    <TextoPadrao estiloEspecifico={styles.textoBotao}>
                        <Ionicons name="save" size={15} color="white"/> Salvar Dados
                    </TextoPadrao>
                </TouchableOpacity>
              </Card.Actions>
            </View>
        </View>
}
