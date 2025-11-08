import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import repairs from '../data/repairs'; 

export default function SearchScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');

  
  const filteredRepairs = repairs.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🔎 Search Repairs</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Type to search..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={filteredRepairs}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => navigation.navigate('RepairDetails', { repair: item })}
          >
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.noResult}>No repair found!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#E8F0FE' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', color: '#007ACC' },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  itemContainer: {
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  itemText: { fontSize: 18, color: '#333' },
  noResult: { textAlign: 'center', color: '#999', marginTop: 20 },
});
