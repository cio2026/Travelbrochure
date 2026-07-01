import { useState } from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";

export default function InfoCard({ title, description, images }) {
  const [open, setOpen] = useState(false);

  const bgColor = open ? "#EF233C" : "#1E3A8A"; // rojo o azul
  const textColor = open ? "#1E3A8A" : "#EF233C"; // invertido

  return (
    <View style={styles.card}>

  
      <Pressable
        onPress={() => setOpen(!open)}
        style={[styles.button, { backgroundColor: bgColor }]}
      >
        <Text style={[styles.buttonText, { color: textColor }]}>
          {title}
        </Text>
      </Pressable>

      {open && (
        <View>

          {images.map((img, index) => (
            <Image key={index} source={img} style={styles.image} />
          ))}

          <Text style={styles.description}>
            {description}
          </Text>

        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 15,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: "#1E3A8A",
  },

  button: {
    padding: 15,
    alignItems: "center",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  image: {
    width: "100%",
    height: 180,
  },

  description: {
    padding: 10,
    textAlign: "center",
    color: "#1E3A8A",
  },
});