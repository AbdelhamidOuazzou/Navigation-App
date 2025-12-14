import React from "react";
import { StyleSheet,Text,Button,View } from "react-native";



export default function Details({navigation}){
return(
        <View style={styles.container}>
            <Text style={styles.text}>You are now in Details</Text>
            <Button title="press here" onPress={()=> navigation.navigate('Profil',{nom: 'Mohamed-Amine Hjirt'})}/>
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