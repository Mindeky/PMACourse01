import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { AuthContext } from "../../context/AuthContext";
import { COLORS } from "../../theme";
import AuthInput from "../../components/AuthInput";
import PrimaryButton from "../../components/PrimaryButton";

export default function SignInScreen() {
  const navigation = useNavigation();
  const { signIn } = React.useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSignIn = () => {
    // Tu neskôr príde kontrola na backende. Zatiaľ len prepne stav.
    signIn();
  };
  const onSignUp = () => navigation.navigate("SignUp");

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Vitajte späť.</Text>
        <Text style={styles.subtitle}>
          Vaše veci sú presne tam, kde ste ich nechali.
        </Text>

        <AuthInput
          label="Email"
          icon="mail-outline"
          placeholder="martina.novakova@gmail.com"
          keyboardType="email-address"
          autoComplete="email"
          value={email}
          onChangeText={setEmail}
        />
        <AuthInput
          label="Heslo"
          secure
          placeholder="Heslo"
          autoComplete="password"
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.forgot} hitSlop={8}>
          <Text style={styles.link}>Zabudli ste heslo?</Text>
        </Pressable>

        <PrimaryButton title="Prihlásiť" onPress={onSignIn} />

        <View style={styles.row}>
          <Text style={styles.muted}>Ešte nemáte účet? </Text>
          <Pressable onPress={onSignUp} hitSlop={8}>
            <Text style={styles.link}>Registrovať sa</Text>
          </Pressable>
        </View>

        <View style={styles.info}>
          <Ionicons
            name="shield-checkmark-outline"
            size={22}
            color={COLORS.primary}
          />
          <Text style={styles.infoText}>
            Váš osobný prehľad vecí. Prístup k nemu máte iba vy.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 24, paddingBottom: 40 },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.title,
    marginBottom: 6,
  },
  subtitle: { fontSize: 14, color: COLORS.text, marginBottom: 28 },
  forgot: { alignSelf: "flex-end", marginBottom: 20, marginTop: -4 },
  link: { color: COLORS.primary, fontSize: 13, fontWeight: "600" },
  muted: { color: COLORS.text, fontSize: 13 },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 24,
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    backgroundColor: COLORS.infoBg,
    borderRadius: 14,
  },
  infoText: { flex: 1, fontSize: 13, color: COLORS.title, lineHeight: 18 },
});
