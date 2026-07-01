import { View, Text, StyleSheet } from "react-native";

export default function Nav() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PARIS GUIDE 🇫🇷</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#1E3A8A", 
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});