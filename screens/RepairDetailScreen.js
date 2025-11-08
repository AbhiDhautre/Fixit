import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown'; 
import repairs from '../data/repairs'; 

export default function RepairDetailScreen({ route, navigation }) {
  const [company, setCompany] = useState(null); 
  const [productNumber, setProductNumber] = useState(null); 
  const [problem, setProblem] = useState(null);

  const companies = [
    { label: 'Haier', value: 'company_a' },
    { label: 'LG', value: 'company_b' },
    { label: 'Bosch', value: 'company_c' },
  ];

  const products = [
    { label: 'Product 1', value: 'product_1' },
    { label: 'Product 2', value: 'product_2' },
  ];

  const problems = [
    { label: 'Water Intake', value: 'problem_1' },
    { label: 'Time Consuming', value: 'problem_2' },
  ];

  let { repair } = route.params || {};

  
  if (!repair) {
    repair = repairs[0]; 
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{repair.title}</Text>

     
      <Dropdown
        style={styles.dropdown}
        data={companies}
        labelField="label"
        valueField="value"
        placeholder="Select Company"
        value={company}
        onChange={(item) => setCompany(item.value)}
      />

      <Dropdown
        style={styles.dropdown}
        data={products}
        labelField="label"
        valueField="value"
        placeholder="Select Product Number"
        value={productNumber}
        onChange={(item) => setProductNumber(item.value)}
      />

      <Dropdown
        style={styles.dropdown}
        data={problems}
        labelField="label"
        valueField="value"
        placeholder="Select Problem Faced"
        value={problem}
        onChange={(item) => setProblem(item.value)}
      />
<Text style={styles.infoText}>
        Could not identify the product? Use "Scan Machine Info".
      </Text>


<View style={styles.buttonContainer}>
  <Button
    title="📷 Scan Machine Info"
    onPress={() => navigation.navigate('CameraScan')}
    color="#6C63FF"
  />
</View>


<View style={styles.buttonContainer}>
  <Button 
    title="🚀 Launch AR Guide" 
    onPress={() => navigation.navigate('ARGuide')} 
    color="#007ACC"
  />
</View>


<View style={styles.buttonContainer}>
  <Button 
    title="🎬 Watch Video Guide" 
    onPress={() => navigation.navigate('VideoGuide')} 
    color="#28A745"
  />
</View>
       
      
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: '#F9F9F9' 
  },
  title: { 
    fontSize: 24,
    fontWeight: 'bold', 
    marginBottom: 20, 
    color: '#333' 
  },
  dropdown: { 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#007ACC',
    borderRadius: 8, 
    padding: 12, 
    backgroundColor: '#FFF' 
  },
  buttonContainer: { 
    marginBottom: 20, 
    borderRadius: 8, 
    overflow: 'hidden' 
  },
  infoText: { 
    fontSize: 16, 
    color: '#555', 
    marginBottom: 15, 
    textAlign: 'center' 
  }
});
