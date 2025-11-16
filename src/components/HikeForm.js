import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { globalStyles, colors } from "../styles/styles";
import { validateHikeForm } from "../utils/validate";

const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  let month = "" + (d.getMonth() + 1);
  let day = "" + d.getDate();
  const year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;
  return `${year}-${month}-${day}`;
};

export default function HikeForm({ initialValues, onSubmit, submitLabel }) {
  const [form, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  const updateField = (key, value) => {
    setFormData({
      ...form,
      [key]: value,
    });
    if (errors[key]) {
      setErrors({
        ...errors,
        [key]: null,
      });
    }
  };

  const onDateChange = (_, selectedDate) => {
    if (Platform.OS === "android") setShowDatePicker(false);
    updateField("date", selectedDate);
  };

  const ErrorText = ({ field }) => {
    return errors[field] ? (
      <Text style={globalStyles.errorTextStyle}>{errors[field]}</Text>
    ) : null;
  };

  const handleSubmit = () => {
    const validationErrors = validateHikeForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      ...form,
      date: formatDate(form.date),
      length: parseFloat(form.length),
      parkingCost: parseFloat(form.parkingCost) || 0,
    });
  };

  return (
    <ScrollView>
      <Text style={globalStyles.label}>Hike Name</Text>
      <TextInput
        style={globalStyles.input}
        placeholder="Hike Name"
        value={form.name}
        onChangeText={(v) => updateField("name", v)}
      />
      <ErrorText field="name" />

      <Text style={globalStyles.label}>Location</Text>
      <TextInput
        style={globalStyles.input}
        placeholder="Location"
        value={form.location}
        onChangeText={(v) => updateField("location", v)}
      />
      <ErrorText field="location" />

      <Text style={globalStyles.label}>Date</Text>
      <TouchableOpacity
        style={[
          globalStyles.input,
          errors.date && { borderColor: colors.error || "red" },
        ]}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={{ color: form.date ? colors.text : colors.placeholder }}>
          {form.date ? formatDate(form.date) : "Select Date (YYYY-MM-DD)"}
        </Text>
      </TouchableOpacity>
      <ErrorText field="date" />

      {showDatePicker && (
        <DateTimePicker
          value={form.date || new Date()}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}

      <Text style={globalStyles.label}>Length & Unit</Text>
      <View style={{ flexDirection: "row" }}>
        <TextInput
          style={[globalStyles.input, { flex: 0.6, marginRight: 10 }]}
          placeholder="Length"
          value={form.length}
          keyboardType="numeric"
          onChangeText={(v) => updateField("length", v)}
        />
        <View style={[globalStyles.dropdown, { flex: 0.4 }]}>
          <Picker
            selectedValue={form.unit}
            onValueChange={(v) => updateField("unit", v)}
          >
            <Picker.Item label="km" value="km" />
            <Picker.Item label="miles" value="miles" />
          </Picker>
        </View>
      </View>
      <ErrorText field="length" />

      <Text style={globalStyles.label}>Difficulty</Text>
      <View style={globalStyles.dropdown}>
        <Picker
          selectedValue={form.difficulty}
          onValueChange={(v) => updateField("difficulty", v)}
        >
          <Picker.Item label="Easy" value="easy" />
          <Picker.Item label="Moderate" value="moderate" />
          <Picker.Item label="Hard" value="hard" />
        </Picker>
      </View>

      <Text style={globalStyles.label}>Parking Available</Text>
      <View style={globalStyles.radioGroup}>
        {["Yes", "No"].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={globalStyles.radioOption}
            onPress={() => updateField("parkingAvailable", opt)}
          >
            <View style={globalStyles.radioButton}>
              {form.parkingAvailable === opt && (
                <View style={globalStyles.radioButtonSelected} />
              )}
            </View>
            <Text style={globalStyles.radioText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={globalStyles.label}>Description</Text>
      <TextInput
        style={globalStyles.textarea}
        placeholder="Description (optional)"
        value={form.description}
        multiline
        onChangeText={(v) => updateField("description", v)}
      />

      <Text style={globalStyles.label}>Trail Type</Text>
      <TextInput
        style={globalStyles.input}
        placeholder="Trail Type (optional)"
        value={form.trailType}
        onChangeText={(v) => updateField("trailType", v)}
      />

      <Text style={globalStyles.label}>Parking Cost</Text>
      <TextInput
        style={globalStyles.input}
        placeholder="Parking Cost (optional)"
        value={form.parkingCost}
        keyboardType="numeric"
        onChangeText={(v) => updateField("parkingCost", v)}
      />

      <TouchableOpacity
        style={[globalStyles.button, globalStyles.buttonPrimary]}
        onPress={handleSubmit}
      >
        <Text style={globalStyles.buttonText}>{submitLabel}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
