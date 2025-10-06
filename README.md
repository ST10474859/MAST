Menu Manager App (MAST POE Project) 

Overview 

This project is a React Native + TypeScript mobile app created for the Mobile App Scripting (MAST5112) Portfolio of Evidence. 
The app allows users to add dishes, view them, check details, and calculate the average price of all dishes. 

It demonstrates: 

The use of React Navigation between multiple screens. 

State management using React’s useState hook. 

Input validation for required fields. 

Dynamic display of user-entered data. 

TypeScript typing for safety and structure. 

Project Structure 

MenuManager/ 
│ 
├── App.tsx 
├── screens/ 
│   ├── HomeScreen.tsx 
│   ├── AddDishScreen.tsx 
│   ├── ShopScreen.tsx 
│   ├── DetailScreen.tsx 
│   └── AverageScreen.tsx 
└── README.md 
 

 

How the App Works 

1 App 

The main entry point of the app. 

Defines all screen routes using React Navigation’s Stack Navigator. 

Holds the global state (dishes) that stores all dish information. 

Passes dishes and setDishes as props to other screens. 

2 HomeScreen 

The home page that connects the user to other screens. 

Displays navigation buttons to: 

Add a new dish 

View all dishes (Shop) 

Calculate average prices 

3 AddDishScreen 

Screen where the user can enter new dish details. 

Contains three input fields: 

Dish name 

Price 

Category 

Uses simple validation to ensure all fields are filled. 

4 ShopScreen 

Displays the list of all dishes added by the user. 

Each item is clickable; tapping it opens the DetailScreen. 

5 DetailScreen 

Shows detailed information about a selected dish. 

Displays name, price, and category. 

6 AverageScreen 

Calculates and displays the average price of all dishes in the list. 

If no dishes are added, it shows a “No dishes added yet” message. 

Programming Concepts Used 

Concept 

Explanation 

State Management 

useState is used to store and update dishes dynamically. 

Navigation 

React Navigation is used for moving between screens and passing parameters. 

Validation 

Ensures users cannot leave fields blank. 

Lists & Mapping 

FlatList dynamically displays all dishes. 

TypeScript Interfaces 

Dish and RootStackParamList enforce structure and prevent runtime errors. 

Props & Route Params 

Screens receive data and functions through navigation props. 


