
import {StyleSheet,Text, View, Button} from 'react-native';


export default function Profil({route,navigation }){
    const {nom} = route.params;

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Good Job {nom} you did it !</Text>
            <Text style={styles.text}>Go back now</Text>
            <Button title="go back" onPress={()=>navigation.navigate('Accueil')}/>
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
    title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    color: '#333', 
  }, 
  text: { 
    fontSize: 16, 
    marginBottom: 20, 
    color: '#555', 
  }, 
});