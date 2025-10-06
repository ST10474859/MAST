import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, DishContext } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'DishDetail'>;

export default function DishDetailScreen({ route, navigation }: Props) {
  const { dish } = route.params;
  const dishContext = useContext(DishContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{dish.name}</Text>
      <Text>{dish.description}</Text>
      <Text>Type: {dish.type}</Text>
      <Text>Price: R{dish.price}</Text>

      <Button title="Delete" color="red" onPress={() => {
        dishContext?.deleteDish(dish.id);
        navigation.goBack();
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});
