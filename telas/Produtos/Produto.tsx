import React, { useState } from "react";
import { Modal, View, TouchableOpacity, Image} from "react-native";
import { Card } from "react-native-paper";
import PagerView from "react-native-pager-view";

import Ionicons from 'react-native-vector-icons/Ionicons';

import Texto from '../../componentes/Texto'
import styles from './estiloProd'

export default function Produto({produto:{id,nome,imagem,descricao,slider}}:any){

     const [open, setOpen] = useState(false)

    return <View>
            <Card mode='elevated' style={styles.card}> 
                <Card.Content>
                    <Texto style={styles.nomeProduto}>{nome}</Texto>
                </Card.Content>
                <Card.Cover source={imagem} style={styles.imagem}/>
                <Card.Actions>
                    <TouchableOpacity style={styles.botao} onPress={() => setOpen(true)}>
                        <Texto estiloEspecifico={styles.textoBotao}>
                            <Ionicons name="list" size={12} color="white"/> Detalhes
                        </Texto>
                    </TouchableOpacity>
              </Card.Actions>
            </Card>

            <Modal animationType='slide' transparent={true} visible={open}>
                <View style={styles.modalContainer}>
                    <View style={styles.modal}>
                        <Texto estiloEspecifico={styles.nomeProduto}>{nome}</Texto>
                        <Texto estiloEspecifico={styles.descProduto}>{descricao}</Texto>
                        {/* <Image source={imagem} style={styles.imagemModal} resizeMode='contain'/> */}
                        <PagerView style={styles.container} initialPage={0}>
                            {/* Monta o laço de repetição para as imagens do Slider */
                                slider.map((img:any, index:any) => (
                                <View style={styles.page} key={index}>
                                    <Image source={img} style={styles.imagemSlider}/>
                                </View>
                            ))}
                        </PagerView>
                        <TouchableOpacity style={styles.botaoModal} onPress={() => setOpen(false)}>
                            <Ionicons name="close" size={40} color="purple"/>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>

    // return <Card mode='elevated' style={Style.card}>
    //     <Card.Content>
    //         <Texto>{nome}</Texto>
    //         <Texto>{descricao}</Texto>
    //     </Card.Content>
    //     <Card.Cover source={imagem}/>
    // </Card>
}