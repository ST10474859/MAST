import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, DishContext, Dish } from './App';
import { v4 as uuidv4 } from 'uuid';

type Props = NativeStackScreenProps<RootStackParamList, 'AddDish'>;

export default function AddDishScreen({ navigation }: Props) {
  const dishContext = useContext(DishContext);

  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [type, setType] = useState<'Starter' | 'Main' | 'Dessert'>('Starter');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    if (!name || !price) return;

    const newDish: Dish = {
      id: uuidv4(),
      name,
      description: desc,
      type,
      price: parseFloat(price),
    };

    dishContext?.addDish(newDish);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Dish</Text>
      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Description" value={desc} onChangeText={setDesc} />
      <TextInput style={styles.input} placeholder="Course Type (Starter/Main/Dessert)" value={type} onChangeText={(val) => setType(val as any)} />
      <TextInput style={styles.input} placeholder="Price" keyboardType="numeric" value={price} onChangeText={setPrice} />
      <Button title="Save Dish" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
});
