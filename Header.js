import React from 'react'
import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import {MaterialIcons} from "@expo/vector-icons";


const Header = () => {
  return (
    <View style ={styles.container}>
        <View style ={styles.logo}>
        <MaterialIcons name ="bolt" size={20} color="#fff"/>
        </View>
        <View style ={styles.main}>
          <Text style ={styles.logoText}>
            Next<Text style ={styles.viewText}>Jobz</Text>
          </Text>
        </View>
        <TouchableOpacity style ={styles.btnContainer}>
          <Text style ={styles.btnText}>Sign In</Text>
        </TouchableOpacity>
    </View>
  )
}


const styles = StyleSheet.create({
container:{
  flexDirection:'row',
  alignItems:'center',
  marginTop:20,
  marginLeft:10,
  justifyContent:'space-between',
},
main:{
  flexDirection:'row',
  flex:1,
  marginRight:250,
  marginLeft:6,
},
logoText:{
  fontSize:20,
  fontWeight:600,
  color:'#5e0afcff',
},
viewText:{
 color:'#65f107ff',
},
logo:{
  width:25,
  height:25,
  borderWidth:1,
  backgroundColor:'blue',
  borderColor:'#eee',
  borderRadius:20,
},
btnContainer:{
  paddingHorizontal:20,
  paddingVertical:8,
  borderColor:'#DDD',
  borderRadius:13,
  borderWidth:1,
  margin:10,
  alignItems:'center',
  justifyContent:'center',
},
btnText:{
  fontSize:15,
  fontWeight:500,
  color:'#4364f5ff',
},
})
export default Header;
