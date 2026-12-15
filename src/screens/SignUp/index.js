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

import { AuthContext } from "../../context/AuthContext";
import { COLORS } from "../../theme";
import AuthInput from "../../components/AuthInput";
import PrimaryButton from "../../components/PrimaryButton";

export default function SignUpScreen() {
  const navigation = useNavigation();
  const { signIn } = React.useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const onSignUp = () => {
    if (!name.trim() || !email.trim()) {
      setError("Vyplňte meno a email.");
    } else if (password.length < 8) {
      setError("Heslo musí mať aspoň 8 znakov.");
    } else if (password !== confirm) {
      setError("Heslá sa nezhodujú.");
    } else {
      setError("");
      signIn(); // po registrácii rovno prihlásime
    }
  };
  // popTo: ak SignIn už v zásobníku je, vráti sa naň, inak ho otvorí
  const onSignIn = () => navigation.popTo("SignIn");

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
        <Text style={styles.title}>Začnite s poriadkom.</Text>
        <Text style={styles.subtitle}>
          Vytvorte si účet a uložte všetky svoje veci na jedno miesto.
        </Text>

        <AuthInput
          label="Meno"
          placeholder="Martina Nováková"
          autoCapitalize="words"
          value={name}
          onChangeText={setName}
        />
        <AuthInput
          label="Email"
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
          value={password}
          onChangeText={setPassword}
        />
        <AuthInput
          label="Potvrdenie hesla"
          secure
          placeholder="Heslo znova"
          value={confirm}
          onChangeText={setConfirm}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <Text style={styles.hint}>
            Použite aspoň 8 znakov, čísla a veľké písmená.
          </Text>
        )}

        <PrimaryButton title="Registrovať" onPress={onSignUp} />

        <Text style={styles.legal}>
          Registráciou súhlasíte s podmienkami používania a ochranou osobných
          údajov.
        </Text>

        <View style={styles.row}>
          <Text style={styles.muted}>Už máte účet? </Text>
          <Pressable onPress={onSignIn} hitSlop={8}>
            <Text style={styles.link}>Prihlásiť sa</Text>
          </Pressable>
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
  subtitle: { fontSize: 14, color: COLORS.text, marginBottom: 24 },
  hint: { fontSize: 12, color: COLORS.text, marginBottom: 16 },
  error: { fontSize: 12, color: COLORS.error, marginBottom: 16 },
  legal: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.text,
    textAlign: "center",
    marginTop: 16,
    paddingHorizontal: 12,
  },
  row: { flexDirection: "row", justifyContent: "center", marginTop: 16 },
  muted: { color: COLORS.text, fontSize: 13 },
  link: { color: COLORS.primary, fontSize: 13, fontWeight: "600" },
});
