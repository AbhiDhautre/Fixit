import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Linking,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import repairs from '../data/repairs';

export default function RepairDetailScreen({ route, navigation }) {
  let { repair } = route.params || {};
  if (!repair) {
    repair = repairs[0];
  }

  const youtubeLinks = {
    1: 'https://youtu.be/tUTA7_wCtLs?si=bz0BIFwUXeJWJFJO',
    2: 'https://youtu.be/J20ScIZ7Yx4?si=3g0V9K9LJu3YqAXa',
    3: 'https://youtu.be/BIGbUorF9H0?si=NC-wnwGG_vcWWwhU',
  };

  const handleWatchVideo = () => {
    if (companyName) {
      const youtubeLink = youtubeLinks[companyName];
      if (youtubeLink) {
        Linking.openURL(youtubeLink).catch(err =>
          console.error('Failed to open URL:', err)
        );
      }
    } else {
      alert('Please select a company first!');
    }
  };

  const [companyName, setCompanyName] = useState(null);
  const [productNumber, setProductNumber] = useState(null);
  const [problem, setProblem] = useState(null);
  const [submissionMessage, setSubmissionMessage] = useState('');

  const companies = [
    { label: 'Haier', value: '1' },
    { label: 'Bosch', value: '2' },
    { label: 'LG', value: '3' },
  ];

  const products = [
    { label: 'Front Load', value: '1' },
    { label: 'Top Load', value: '2' },
    { label: 'Semi-Automatic', value: '3' },
    { label: 'Fully Automatic', value: '4' },
  ];

  const problems = [
    { label: 'No Water In-Take', value: '1' },
    { label: 'Damaged door seal', value: '2' },
    { label: 'Faulty drain pump', value: '3' },
  ];

  const getCompanyLogo = (label) => {
    switch (label) {
      case 'Haier':
        return require('../assets/haier.jpg');
      case 'Bosch':
        return require('../assets/Bosch.jpg');
      case 'LG':
        return require('../assets/LG-Logo.png');
      default:
        return null;
    }
  };

  const handleSubmit = () => {
    console.log({ companyName, productNumber, problem });
    setSubmissionMessage('Your query has been submitted successfully!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{repair.title}</Text>

      <Text style={styles.label}>Select Company</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.logoRow}
      >
        {companies.map((company, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.logoContainer,
              companyName === company.value && styles.selectedLogo,
            ]}
            onPress={() => setCompanyName(company.value)}
          >
            <Image
              source={getCompanyLogo(company.label)}
              style={styles.logo}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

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
          onPress={handleWatchVideo}
          color="#28A745"
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Submit Query"
          onPress={handleSubmit}
          color="#FF5733"
        />
      </View>

      <Button
        title="📷 Scan Machine Info"
        onPress={() => navigation.navigate('CameraScan')}
        color="#6C63FF"
      />

      {submissionMessage ? (
        <Text style={styles.message}>{submissionMessage}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  label: { fontWeight: '600', marginBottom: 5, fontSize: 16 },
  logoRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  logoContainer: {
    marginRight: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 5,
    backgroundColor: '#FFF',
  },
  selectedLogo: {
    borderColor: '#007ACC',
  },
  logo: {
    width: 60,
    height: 60,
  },
  dropdown: {
    marginBottom: 15,
    height: 50,
    borderColor: '#007ACC',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#F4F8FF',
    paddingLeft: 10,
  },
  buttonContainer: { marginBottom: 15 },
  message: {
    marginTop: 20,
    fontSize: 16,
    color: 'green',
    fontWeight: 'bold',
  },
});
