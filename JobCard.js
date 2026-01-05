import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';

export default function JobCard() {
  return (
    <View style={styles.jobCard}>
      <View style={styles.cardTop}>
        <View style={styles.companyLogoBg}>
           <FontAwesome5 name="google" size={24} color="#DB4437" />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.jobTitle}>UI/UX Designer</Text>
          <Text style={styles.companyName}>Google LLC</Text>
        </View>
        <Ionicons name="bookmark-outline" size={24} color="#6C63FF" />
      </View>

      <Text style={styles.locationText}>Gulshan, Dhaka</Text>
      <Text style={styles.salaryText}>40K - 50K <Text style={{color: '#888'}}>/month</Text></Text>

      <View style={styles.cardFooter}>
        <View style={styles.tagContainer}>
          <View style={styles.tag}><Text style={styles.tagText}>Full Time</Text></View>
          <View style={styles.tag}><Text style={styles.tagText}>Onsite</Text></View>
        </View>
        <TouchableOpacity style={styles.applyBtn}>
          <Text style={styles.applyBtnText}>Apply now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  jobCard: { 
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderRadius: 20,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 10,
     elevation: 2,
    },
  cardTop: { 
    flexDirection: 'row',
    alignItems: 'center',
   },
  companyLogoBg: {
     backgroundColor: '#F8F8F8',
     padding: 10,
     borderRadius: 12,
     },
  jobTitle: {
     fontSize: 17,
      fontWeight: 'bold',
     },
  companyName: { 
    color: '#777', 
    marginTop: 2, 
  },
  locationText: {
     color: '#555',
      marginTop: 15 ,
    },
  salaryText: {
     fontSize: 18,
      fontWeight: 'bold',
       color: '#6C63FF',
        marginVertical: 10,
       },
  cardFooter: { 
    flexDirection: 'row',
     justifyContent: 'space-between',
      alignItems: 'center', 
    },
  tagContainer: { 
    flexDirection: 'row',
  },
  tag: {
     borderWidth: 1,
      borderColor: '#DDD',
       borderRadius: 8,
        paddingHorizontal: 10, 
        paddingVertical: 5,
         marginRight: 8 ,
        },
  tagText: { 
    fontSize: 12,
    color: '#666',
   },
  applyBtn: {
     backgroundColor: '#6C63FF',
      borderRadius: 10, 
      paddingHorizontal: 20, 
      paddingVertical: 10 ,
    },
  applyBtnText: {
     color: '#fff',
     fontWeight: 'bold'
     },
});