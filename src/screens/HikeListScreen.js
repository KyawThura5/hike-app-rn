import React, { useEffect, useLayoutEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import {
  getAllHikes,
  deleteHike,
  resetHikeTable,
} from "../services/HikeService";
import { Ionicons } from "@expo/vector-icons";
import { globalStyles } from "../styles/styles";
import HikeItem from "../components/HikeItem";

export default function HikeListScreen({ navigation }) {
  const [hikes, setHikes] = useState([]);

  const loadHikes = async () => {
    const rows = await getAllHikes();
    setHikes(rows);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadHikes);
    return unsubscribe;
  }, [navigation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity style={{ marginRight: 15 }} onPress={confirmReset}>
          <Ionicons name="refresh" size={24} color="#040404ff" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const confirmReset = () => {
    Alert.alert(
      "Reset Hike List",
      "Are you sure you want to delete all hikes? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetHikeTable();
            Alert.alert("Success", "All hikes have been deleted.");
            loadHikes();
          },
        },
      ],
      { cancelable: true }
    );
  };

  const confrimDelete = (id, name) => {
    Alert.alert(
      "Delete Hike",
      `Are you sure you want to delete the hike "${name}"? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes",
          style: "destructive",
          onPress: async () => {
            await deleteHike(id);
            Alert.alert("Success", "Hike deleted successfully!");
            loadHikes();
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={globalStyles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {hikes.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 20, color: "#666" }}>
            No hikes added yet.
          </Text>
        ) : (
          hikes.map((hike) => (
            <HikeItem
              key={hike.id}
              hike={hike}
              onDelete={() => confrimDelete(hike.id, hike.name)}
              onPress={() =>
                navigation.navigate("EditHike", { hikeId: hike.id })
              }
            />
          ))
        )}
      </ScrollView>
      <TouchableOpacity
        style={globalStyles.floatingButton}
        onPress={() => navigation.navigate("AddHike")}
      >
        <Text style={globalStyles.floatingButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
