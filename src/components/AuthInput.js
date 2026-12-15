import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme";

// label  - popis nad poľom
// icon   - ikona vpravo (napr. "mail-outline")
// secure - heslo s ikonou oka na zobrazenie/skrytie
export default function AuthInput({ label, icon, secure = false, ...props }) {
  const [hidden, setHidden] = useState(secure);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.field}>
        <TextInput
          style={styles.input}
          placeholderTextColor="#9AA1B5"
          autoCapitalize="none"
          secureTextEntry={hidden}
          {...props}
        />
        {secure ? (
          <Pressable onPress={() => setHidden(!hidden)} hitSlop={10}>
            <Ionicons
              name={hidden ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={COLORS.title}
            />
          </Pressable>
        ) : icon ? (
          <Ionicons name={icon} size={20} color={COLORS.title} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.title,
    marginBottom: 6,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
  },
  input: { flex: 1, fontSize: 15, color: COLORS.title },
});
