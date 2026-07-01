import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Travel Brochure - Paris 🇫🇷
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#1E3A8A", 
  },
  text: {
    color: "#FFFFFF", 
    fontWeight: "bold",
  },
});