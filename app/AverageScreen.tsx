import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DishContext } from './App';

export default function AverageScreen() {
  const dishContext = useContext(DishContext);

  if (!dishContext || dishContext.dishes.length === 0) {
    return <View style={styles.container}><Text>No dishes available</Text></View>;
  }

  const avg = (type?: string) => {
    const list = type ? dishContext.dishes.filter(d => d.type === type) : dishContext.dishes;
    if (list.length === 0) return 0;
    return (list.reduce((sum, d) => sum + d.price, 0) / list.length).toFixed(2);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Average Prices</Text>
      <Text>Starters: R{avg('Starter')}</Text>
      <Text>Mains: R{avg('Main')}</Text>
      <Text>Desserts: R{avg('Dessert')}</Text>
      <Text>Overall Average: R{avg()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});
