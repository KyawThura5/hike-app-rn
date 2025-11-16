import React, { useEffect, useState } from "react";
import { View, Text, Alert } from "react-native";
import HikeForm from "../components/HikeForm";
import { globalStyles } from "../styles/styles";
import { getHikeById, updateHike } from "../services/HikeService";

export default function EditHikeScreen({ route, navigation }) {
  const { hikeId } = route.params;
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    loadHike();
  }, []);

  const loadHike = async () => {
    const hike = await getHikeById(hikeId);
    if (!hike) {
      Alert.alert("Error", "Hike not found.");
      navigation.goBack();
      return;
    }
    setInitialValues({
      ...hike,
      date: new Date(hike.date),
      length: hike.length.toString(),
      parkingCost: hike.parkingCost ? hike.parkingCost.toString() : " ",
    });
  };

  const handleUpdate = (updated) => {
    const confirmMessage = `
    Name: ${updated.name}
    Location: ${updated.location}
    Date: ${updated.date}
    Length: ${updated.length} ${updated.unit}
    Difficulty: ${updated.difficulty}
    Parking: ${updated.parkingAvailable}
    Trail Type: ${updated.trailType || "N/A"}
    Description: ${updated.description || "N/A"}
        `;
    Alert.alert("Confirm Update", confirmMessage, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Update",
        onPress: async () => {
          await updateHike(hikeId, updated);
          Alert.alert("Success", "Hike updated successfully.");
          navigation.goBack();
        },
      },
    ]);
  };

  if (!initialValues) {
    return (
      <View style={globalStyles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }
  return (
    <View style={globalStyles.container}>
      <HikeForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        submitLabel="Update Hike"
      />
    </View>
  );
}
