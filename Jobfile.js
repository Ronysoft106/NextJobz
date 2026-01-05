import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'

const Jobfile = () => {
  return (
    <View style={styles.container}>
            <Text style={styles.jobs}>Jobs Near You</Text>
        
            <TouchableOpacity style={styles.btnContainer}>
            <Text style ={styles.btnText}>See All</Text>
            </TouchableOpacity>
            </View>
  )
}


const styles = StyleSheet.create({
container:{
flexDirection:'row',
alignItems:'center',
justifyContent:'space-between',
},
btnContainer:{
   elevation:6,
   shadowOpacity:0.3,
},

btnText:{
    fontSize:17,
    fontWeight:600,
    color:'#74195dff'
},
jobs:{
    fontSize:17,
    fontWeight:'bold',
    margin:13,
}
})
export default Jobfile;
