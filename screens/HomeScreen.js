import React from 'react';
import { View, FlatList, Text, StyleSheet, SafeAreaView, Button } from 'react-native';
import repairs from '../data/repairs';
import RepairCard from '../components/RepairCard';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      
      <Button
        title="🔍 Search Products To Repair"
        onPress={() => navigation.navigate('Search')}
        color="#007ACC" 
      />

      <Text style={styles.title}>🔧FixIt</Text>
      <Text style={styles.subtitle}>DIY Repair Assistant</Text>

      <FlatList
        data={repairs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RepairCard
            title={item.title}
            description={item.description}
            onPress={() => navigation.navigate('RepairDetails', { repair: item })}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007ACC',
    marginTop: 20,
    textAlign: 'center',
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 20,
    color: '#333',
    marginBottom: 25,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
