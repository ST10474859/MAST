import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, DishContext } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const dishContext = useContext(DishContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Client 👨‍🍳</Text>
      <Text>Total Dishes: {dishContext?.dishes.length}</Text>

      <Button title="➕ Add New Dish" onPress={() => navigation.navigate('AddDish')} />
      <Button title="📄 View All Dishes" onPress={() => navigation.navigate('Shop')} />
      <Button title="📊 View Average Prices" onPress={() => navigation.navigate('Average')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});
