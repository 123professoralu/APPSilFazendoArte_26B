import { FlatList, View } from "react-native";

import CadaProduto from './Produto'
import Style from './estiloProd'
import Texto from '../../componentes/Texto'

export default function Index({itens}:any){
    return <View style={Style.corFundo}>
                <Texto estiloEspecifico={Style.titulo}>{itens.titulo}</Texto>
                <FlatList
                    data={itens.lista}
                    renderItem={({item})=> <CadaProduto produto={item} />}
                    keyExtractor={itens.lista.id}/>
            </View>
}