import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthContext } from "./src/context/AuthContext";
import { COLORS } from "./src/theme";
import WelcomeScreen from "./src/screens/Welcome";
import SignInScreen from "./src/screens/SignIn";
import SignUpScreen from "./src/screens/SignUp";
import HomeScreen from "./src/screens/Home";

const Stack = createNativeStackNavigator();

function RootStack({ isSigned }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: "left",
        headerShadowVisible: false,
        headerStyle: { backgroundColor: COLORS.background },
        headerTintColor: COLORS.title,
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      {isSigned() ? (
        // Prihlásený vidí len Home
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Domov" }}
        />
      ) : (
        // Neprihlásený: Welcome je prvá, potom SignIn a SignUp
        <>
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SignIn"
            component={SignInScreen}
            options={{ title: "Prihlásenie" }}
          />
          <Stack.Screen
            name="SignUp"
            component={SignUpScreen}
            options={{ title: "Registrácia" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const [signed, setSigned] = React.useState(false);

  // true = ukáže sa Home, false = Welcome / SignIn / SignUp
  const isSigned = () => signed;

  const auth = {
    signIn: () => setSigned(true),
    signOut: () => setSigned(false),
  };

  return (
    <AuthContext.Provider value={auth}>
      <NavigationContainer>
        <RootStack isSigned={isSigned} />
      </NavigationContainer>
      <StatusBar style="dark" />
    </AuthContext.Provider>
  );
}