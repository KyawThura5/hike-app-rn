import { StyleSheet } from "react-native";
const INPUT_HEIGHT = 50;
export const colors = {
  primary: "#2e86de",
  secondary: "#48dbfb",
  background: "#f2f4f7",
  text: "#1e272e",
  border: "#e1e5ea",
  danger: "#e84118",
  placeHolder: "#a4b0be",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: colors.text,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#555",
    marginBottom: 6,
    marginTop: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
    height: INPUT_HEIGHT,
    paddingHorizontal: 10,
    paddingVertical: 0,
    textAlignVertical: "center",
    justifyContent: "center",
    shadowColor: "#000",
    showdowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: 6,
    borderRadius: 10,
    backgroundColor: "#fff",
    marginBottom: 12,
    height: INPUT_HEIGHT,
    justifyContent: "center",
    shadowColor: "#000",
    showdowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  button: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
  },

  buttonPrimary: {
    backgroundColor: colors.primary,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  buttonDanger: {
    backgroundColor: colors.danger,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "500",
    fontSize: 16,
    letterSpacing: 0.3,
  },

  floatingButton: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  floatingButtonText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  errorTextStyle: {
    color: colors.danger,
    fontSize: 12,
    marginBottom: 4,
    marginTop: -8,
    paddingLeft: 5,
  },

  radioGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },

  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  radioButtonSelected: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },

  radioText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "500",
  },

  textarea: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
    height: 100,
    textAlignVertical: "top",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  deleteButton: {
    backgroundColor: colors.danger,
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
    alignSelf: "flex-start",
    marginTop: 10,
  },

  listCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  listCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  listCardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },

  difficultyBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginLeft: 8,
    alignSelf: "flex-start",
  },

  difficultyText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  listCardRowWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  listCardRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  listCardText: {
    marginLeft: 6,
    fontSize: 14,
    color: "#555",
  },
});
