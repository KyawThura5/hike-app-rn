import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { globalStyles, colors } from "../styles/styles";
import { Ionicons } from "@expo/vector-icons";

export default function HikeItem({ hike, onPress, onDelete }) {
  const formatDate = (dateStr) => {
    const parts = dateStr.split("-");
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dateStr;
  };

  const getDifficultyColor = (level) => {
    switch (level.toLowerCase()) {
      case "easy":
        return "#2ecc71";
      case "moderate":
        return "#f1c40f";
      case "hard":
        return "#e74c3c";
      default:
        return colors.primary;
    }
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={globalStyles.listCard}>
        <View style={globalStyles.listCardHeader}>
          <Text style={globalStyles.listCardTitle}>{hike.name}</Text>
          <TouchableOpacity onPress={onDelete}>
            <Ionicons name="trash-outline" size={24} color={colors.danger} />
          </TouchableOpacity>
        </View>

        <View style={globalStyles.listCardRowWrap}>
          <View style={globalStyles.listCardRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={globalStyles.listCardText}>{hike.location}</Text>
          </View>
          <View style={globalStyles.listCardRow}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={globalStyles.listCardText}>
              {formatDate(hike.date)}
            </Text>
          </View>
        </View>

        <View style={globalStyles.listCardRowWrap}>
          <View style={globalStyles.listCardRow}>
            <Ionicons
              name="navigate-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={globalStyles.listCardText}>
              {hike.length} {hike.unit}
            </Text>
          </View>
          <View style={globalStyles.listCardRow}>
            <Ionicons
              name="bar-chart-outline"
              size={18}
              color={colors.primary}
            />
            <View
              style={[
                globalStyles.difficultyBadge,
                { backgroundColor: getDifficultyColor(hike.difficulty) },
              ]}
            >
              <Text style={globalStyles.difficultyText}>{hike.difficulty}</Text>
            </View>
          </View>
        </View>

        <View style={globalStyles.listCardRowWrap}>
          <View style={globalStyles.listCardRow}>
            <Ionicons name="car-outline" size={18} color={colors.primary} />
            <Text style={globalStyles.listCardText}>
              {hike.parkingAvailable}
            </Text>
          </View>
          {hike.trailType && (
            <View style={globalStyles.listCardRow}>
              <Ionicons
                name="trail-sign-outline"
                size={18}
                color={colors.primary}
              />
              <Text style={globalStyles.listCardText}>{hike.trailType}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
