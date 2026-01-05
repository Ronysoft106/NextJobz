import { StyleSheet, View } from 'react-native'
import Header from "./src/components/Header";
import SearchBar from "./src/components/SearchBar";
import Banner from "./src/components/Banner";
import Jobfile from "./src/components/Jobfile";
import JobCard from "./src/components/JobCard";


const App = () => {
  return (
    <View>
       <Header></Header>
       <SearchBar></SearchBar>
       <Banner></Banner>
       <Jobfile></Jobfile>
       <JobCard></JobCard>
    </View>
  )
}


const styles = StyleSheet.create({

})
export default App;
