import { StyleSheet, Text, View, Image } from 'react-native'

const Banner = () => {
  return (
    <View style={styles.container}>
        <View style ={styles.leftContent}>
            <Text style={styles.title}>The future is for{'\n'}those who take the{'\n'}next step</Text>
            <View style ={styles.statRow}>
                <View> 
                <Text style={styles.statNumber}>2,102</Text>
                <Text style={styles.statLabel}>Active Jobs</Text>
                </View>

                <View style={styles.divider}/>
                <View>
                <Text style={styles.statNumber}>702</Text>
                <Text style={styles.statLabel}>Organizations</Text>
                </View>
            </View>
            <View style ={styles.leftContent}>
            <Image source ={require ("../../assets/Rony.png")} style={styles.image}
            resizeMode='contain' />
            </View>
      
        </View> 
    </View>
    
  )
}


const styles = StyleSheet.create({
container:{
    marginVertical:20,
    borderRadius:24,
    overflow:'hidden',
    elevation:8,
    shadowColor:'#6b5c5cff',
    shadowOffset:{width:0, height:4},
    shadowOpacity:.5,
    height:200,
    shadowRadius:5,
    backgroundColor:'#1c07b8ff',
    margin:10,
},
leftContent:{
    flex:1,
    flexDirection:'row',
    paddingHorizontal:20,
    paddingTop:20,
},
title:{
    fontSize:20,
    fontWeight:600,
    color:'white',
    padding:20,
},
statRow:{
    flexDirection:"row",
    alignItems:'center',
    padding:20,
},
statNumber:{
fontSize:17,
fontWeight:'bold',
color:'#fff',
},
statLabel:{
color:'#fff',
fontSize:11,
},
divider:{
    width:1,
    height:25,
    backgroundColor:'#fff',
    marginHorizontal:15,
},
image:{
width:190,
height:160,
bottom:90,
marginLeft:264,
},
leftContent:{
    flex:1.5,
    paddingBottom:7,
    justifyContent:'center',
}
})
export default Banner;
