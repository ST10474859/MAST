import React, { useContext, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, DishContext } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'Shop'>;

export default function ShopScreen({ navigation }: Props) {
  const dishContext = useContext(DishContext);
  const [filter, setFilter] = useState<'All' | 'Starter' | 'Main' | 'Dessert'>('All');

  const filtered = dishContext?.dishes.filter(d => filter === 'All' || d.type === filter) || [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Dishes</Text>
      <View style={styles.filterRow}>
        <Button title="All" onPress={() => setFilter('All')} />
        <Button title="Starter" onPress={() => setFilter('Starter')} />
        <Button title="Main" onPress={() => setFilter('Main')} />
        <Button title="Dessert" onPress={() => setFilter('Dessert')} />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name} - R{item.price}</Text>
            <Button title="View" onPress={() => navigation.navigate('DishDetail', { dish: item })} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  filterRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  item: { padding: 10, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between' },
});
