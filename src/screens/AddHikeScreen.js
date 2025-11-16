import React, { useState } from "react";
import { View, Text, Alert } from "react-native";
import HikeFrom from "../components/HikeForm";
import { addHike } from "../services/HikeService";
import { globalStyles } from "../styles/styles";

export default function AddHikeScreen({ navigation }) {
  const initialValues = {
    name: "",
    location: "",
    date: null,
    length: "",
    unit: "km",
    difficulty: "easy",
    parkingAvailable: "Yes",
    description: "",
    trailType: "",
    parkingCost: "",
  };

  const handleCreate = (form) => {
    const confirmMessage = `
    Name: ${form.name}
    Location: ${form.location}
    Date: ${form.date}
    Length: ${form.length} ${form.unit}
    Difficulty: ${form.difficulty}
    Parking: ${form.parkingAvailable}
    Trail Type: ${form.trailType || "N/A"}
    Description: ${form.description || "N/A"}
    Parking Cost: ${form.parkingCost || "0"};`;

    Alert.alert("Confirm Hike Details", confirmMessage, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Save",
        onPress: async () => {
          console.log("Adding hike with data:", form);
          await addHike(form);
          Alert.alert("Success", "Hike added successfully!");
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={globalStyles.container}>
      <HikeFrom
        initialValues={initialValues}
        onSubmit={handleCreate}
        submitLabel="Add Hike"
      />
    </View>
  );
}
