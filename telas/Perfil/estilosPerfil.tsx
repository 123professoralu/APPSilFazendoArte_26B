import { StyleSheet } from "react-native";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: "#6c5491",
  },
  formContainer: {
    marginTop: 20,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: '#582770',
  },
  card:{ 
    width: '95%',
    marginTop: 20,
    backgroundColor: '#582770',
    borderRadius: 15,
    alignSelf: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset:{
      width: 40,
      height: 10,
    },
    shadowOpacity: 0.9,
    shadowRadius: 5,
  },
  camera: {
    width: '80%',
    height: '40%',
    alignSelf: 'center',
    borderRadius: 20,
  },
  cameraContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  cameraVirarBotao: {
    position: 'absolute',
    bottom: 10,
    left: 20,
  },
  cameraBotao: {
    position: 'absolute',
    bottom: 10,
    right: 20,
  },
  cameraTexto: {
    fontSize: 20,
    marginBottom: 5,
    color: 'white',
    alignContent: 'center',
  },
  text: {
    paddingTop: 10,
    fontSize: 16,
    color: "white",
  },
  input: {
    marginBottom: 10,
    width: 320,
    fontSize: 16,
    backgroundColor: "white",
    padding: 10,
  },
  botao: {
      width: "80%",
      backgroundColor: "#582770",
      paddingBottom: 5,
      // marginRight: '10%',
      borderRadius: 10,
      borderWidth: 0.5,
      borderColor: 'white',
  },
  textoBotao: {
      width: "100%",
      fontSize: 16,
      color: "white",
      textAlign: "center",
  },
});

export default Styles;