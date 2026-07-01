import { View, Text, Image, StyleSheet } from "react-native";

export default function Hero() {
  return (
    <View style={styles.container}>
      
      <Image
        source={require("../assets/bandera.jpg")}
        style={styles.image}
      />

      <Text style={styles.title}>
        TRAVEL AND LEARN IN PARIS!
      </Text>

      <Text style={styles.subtitle}>
        Discover the city of lights, culture and fashion.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 15,
    color: "#EF233C", 
  },
  subtitle: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
    color: "#1E3A8A", 
  },
});