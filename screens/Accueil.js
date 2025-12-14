
import { StyleSheet,Text,Button, View } from "react-native";


export default function Accueil({navigation}){

    return(
          <View style={styles.container}>
            <Text style={styles.text}>Press the button to go to details: </Text>
            <Button title="press here" onPress={ () => navigation.navigate('Details')}/>
          </View>  
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: { 
    fontSize: 16, 
    marginBottom: 20, 
    color: '#555', 
  }, 
});