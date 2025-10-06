import React, { useState, createContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './HomeScreen';
import AddDishScreen from './AddDishScreen';
import DishDetailScreen from './DishDetailScreen';
import ShopScreen from './ShopScreen';
import AverageScreen from './AverageScreen';

export type Dish = {
  id: string;
  name: string;
  description: string;
  type: 'Starter' | 'Main' | 'Dessert';
  price: number;
};

type DishContextType = {
  dishes: Dish[];
  addDish: (dish: Dish) => void;
  updateDish: (dish: Dish) => void;
  deleteDish: (id: string) => void;
};

export const DishContext = createContext<DishContextType | undefined>(undefined);

export type RootStackParamList = {
  Home: undefined;
  AddDish: undefined;
  DishDetail: { dish: Dish };
  Shop: undefined;
  Average: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [dishes, setDishes] = useState<Dish[]>([]);

  const addDish = (dish: Dish) => setDishes([...dishes, dish]);
  const updateDish = (dish: Dish) =>
    setDishes(dishes.map(d => (d.id === dish.id ? dish : d)));
  const deleteDish = (id: string) =>
    setDishes(dishes.filter(d => d.id !== id));

  return (
    <DishContext.Provider value={{ dishes, addDish, updateDish, deleteDish }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="AddDish" component={AddDishScreen} />
          <Stack.Screen name="DishDetail" component={DishDetailScreen} />
          <Stack.Screen name="Shop" component={ShopScreen} />
          <Stack.Screen name="Average" component={AverageScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </DishContext.Provider>
  );
}
