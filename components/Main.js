import { useState } from "react";
import { View, TextInput, StyleSheet, FlatList } from "react-native";

import Hero from "./Hero";
import InfoCard from "./InfoCard";
import Footer from "./Footer";
import { parisSections } from "../data/parisData";

export default function Main() {
  const [search, setSearch] = useState("");

  const filteredData = parisSections.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <FlatList
      data={filteredData}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={
        <View>
          <Hero />

          <TextInput
            placeholder="Search section..."
            placeholderTextColor="#1E3A8A"
            value={search}
            onChangeText={setSearch}
            style={styles.input}
          />
        </View>
      }
      renderItem={({ item }) => (
        <InfoCard
          title={item.title}
          description={item.description}
          images={item.images}
        />
      )}
      ListFooterComponent={<Footer />}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#FFFFFF",
    margin: 15,
    padding: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#1E3A8A",
  },
});