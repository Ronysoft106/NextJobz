import { StyleSheet, TextInput, View } from 'react-native'
import { Ionicons } from "@expo/vector-icons";

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <Ionicons 
        name="search"
        color="#9b9595ff"  
        size={20} 
        style={styles.searchIcon}
      />

      <TextInput
        placeholder="Search for a job or company"
        style={styles.searchInput}
        placeholderTextColor="#555"
        underlineColorAndroid="transparent" 
      />

      <Ionicons 
        name="options-outline" 
        size={20} 
        color="#68035aff" style={styles.optionIcon}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,       
    backgroundColor:'#cac1c1ff',
    borderRadius:15,
    margin:10,  
  },
  searchIcon: {
    marginLeft:9,
  },
  searchInput: {
    elevation:3,
    fontSize:15,
    borderWidth:0,
    outlineStyle:'none',
    backgroundColor:'transparent',
    marginLeft:16,
    flex:1,
  },
  optionIcon:{
    right:10,
    position:'absolute',
  }
})

export default SearchBar; 