import { StyleSheet } from "react-native";

const estilosProd = StyleSheet.create({
    corFundo: {
        backgroundColor: "#6c5491",
        paddingBottom: 50,
        paddingTop: 40,
        height: '100%',
    },
    titulo: {
        marginTop: 25,
        fontSize: 30,
        color: "white",
        textAlign: "center",
        width: "100%",
    },
    card: {
        width: "90%",
        margin: 10,
        alignSelf: "center",
        borderWidth: 3,
        borderColor: "black",
        backgroundColor: "#CCCCFF",
    },
    nomeProduto: {
        fontWeight: 'bold',
        color: "purple",
        fontSize: 22,
        paddingBottom: 5,
        paddingTop: 20,
    },
    descProduto: {
        fontFamily: 'Padrao',
        color: "purple",
        fontSize: 16,
        paddingBottom: 10,
    },
    imagem: {
        width: "95%",
        alignSelf: "center",
    },
    imagemModal: {
        width: '90%', 
        height: '60%',
        borderRadius: 60, 
        alignSelf: "center"
    },
    imagemSlider: {
        width: '95%',
        height: '95%',
        alignSelf: "center",
        borderWidth: 1,
        borderRadius: 15,
    },
    page: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    modal: {
        backgroundColor: "#E5E6FA",
        width: "98%",
        height: 500,
        borderWidth: 3,
        borderColor: "#6600CC",
        borderRadius: 10,
        paddingLeft: 10,
        paddingRight: 10,
    },
    modalContainer: {
        height: '100%',
        flex: 1,
        justifyContent: 'center',
        alignItems:  'center',
        backgroundColor: 'rgba(21, 17, 24, 0.65)',  
    },
    botaoModal: {
       left: "85%",
       paddingBottom: 10,
    },
    botao: {
        width: "30%",
        backgroundColor: "#650086",
        borderRadius: 10,
        paddingBottom: 5,
    },
    botaoFav: {
        borderColor: "#6600CC",
        backgroundColor: "#CCCCFF",
    },
    textoBotao: {
        fontFamily: 'Padrao',
        width: "100%",
        fontSize: 16,
        color: "white",
        textAlign: "center",
    },
    container: {
        flex: 1,
    },
})

export default estilosProd;