import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddHikeScreen from "./src/screens/AddHikeScreen";
import HikeListScreen from "./src/screens/HikeListScreen";
import EditHikeScreen from "./src/screens/EditHikeScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HikeList">
        <Stack.Screen
          name="HikeList"
          component={HikeListScreen}
          options={{ title: "Hike List" }}
        />
        <Stack.Screen
          name="AddHike"
          component={AddHikeScreen}
          options={{ title: "Add Hike" }}
        />
        <Stack.Screen
          name="EditHike"
          component={EditHikeScreen}
          options={{ title: "Edit Hike" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
