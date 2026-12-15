import React from "react";
import { View, Text, Button } from "react-native";
import { AuthContext } from "../../context/AuthContext";

// Zástupná obrazovka - nahraď svojou
export default function HomeScreen() {
  const { signOut } = React.useContext(AuthContext);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Home</Text>
      <Button title="Odhlásiť sa" onPress={signOut} />
    </View>
  );
}
