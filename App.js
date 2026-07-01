import { SafeAreaView } from "react-native";

import Nav from "./components/Nav";
import Main from "./components/Main";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Nav />
      <Main />
    </SafeAreaView>
  );
}