import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// Keď budeš mať obrázok police, ulož ho do assets/ a odkomentuj:
// const HERO_IMAGE = require("../../../assets/police.jpg");
const HERO_IMAGE = null;

const COLORS = {
  background: "#F7F8FC",
  primary: "#4F6BFF", // odhad zo screenshotu, prepíš hex z Figmy
  title: "#1B2140",
  text: "#6B7280",
  placeholder: "#E8E1D3",
};

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoRow}>
        <View style={styles.logoIcon}>
          <Ionicons name="home-outline" size={24} color="#fff" />
        </View>
        <Text style={styles.logoText}>Domovník</Text>
      </View>

      {/* Ilustrácia */}
      <View style={styles.heroWrap}>
        {HERO_IMAGE ? (
          <Image source={HERO_IMAGE} style={styles.hero} resizeMode="cover" />
        ) : (
          <View style={[styles.hero, styles.heroPlaceholder]}>
            <Ionicons name="home-outline" size={72} color="#8A8372" />
          </View>
        )}
      </View>

      {/* Texty */}
      <View style={styles.texts}>
        <Text style={styles.title}>Všetko má svoje miesto.</Text>
        <Text style={styles.subtitle}>
          Majte prehľad o veciach doma aj v kancelárii. Nájdite ich za pár
          sekúnd.
        </Text>
      </View>

      {/* Tlačidlá */}
      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonPrimary,
            pressed && styles.pressed,
          ]}
          onPress={() => navigation.navigate("SignIn")}
        >
          <Text style={styles.buttonPrimaryText}>Prihlásiť sa</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonSecondary,
            pressed && styles.pressed,
          ]}
          onPress={() => navigation.navigate("SignUp")}
        >
          <Text style={styles.buttonSecondaryText}>Registrovať sa</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>Menej hľadania. Viac poriadku.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    gap: 10,
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.title,
  },
  heroWrap: {
    flex: 1,
    marginTop: 24,
    marginBottom: 24,
  },
  hero: {
    flex: 1,
    width: "100%",
    borderRadius: 24,
  },
  heroPlaceholder: {
    backgroundColor: COLORS.placeholder,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.title,
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
    textAlign: "center",
    paddingHorizontal: 8,
  },
  buttons: {
    gap: 12,
  },
  button: {
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: COLORS.primary,
  },
  buttonPrimaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonSecondary: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#DDE2F5",
  },
  buttonSecondaryText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.8,
  },
  footer: {
    textAlign: "center",
    color: COLORS.text,
    fontSize: 12,
    marginTop: 20,
    marginBottom: 8,
  },
});
