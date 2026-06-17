// src/screens/LanguageScreen.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  AccessibilityRole,
} from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useLanguage } from "../contexts/LanguageContext";

// Type your routes used here (keep in sync with RootNavigator)
type RootStackParamList = {
  Language: undefined;
  Login: undefined;
  Otp: { mobile: string } | undefined;
  ProfileSetup: undefined;
  Tabs: undefined;
  // add others if needed
};

export default function LanguageScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { lang, setLang } = useLanguage();

  const languages = [
    { key: "en" as const, label: "English" },
    { key: "hi" as const, label: "हिन्दी" },
    { key: "pa" as const, label: "ਪੰਜਾਬੀ" },
  ];

  function onContinue() {
    // navigate to Login (or change as your flow requires)
    navigation.navigate("Login");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Language</Text>
      <Text style={styles.subtitle}>भाषा चुनें • ਭਾਸ਼ਾ ਚੁਣੋ</Text>

      <View style={styles.row}>
        {languages.map((l) => {
          const active = lang === l.key;
          return (
            <TouchableOpacity
              key={l.key}
              accessible={true}
              accessibilityRole={"button" as AccessibilityRole}
              accessibilityState={{ selected: active }}
              onPress={() => setLang(l.key)}
              style={[styles.langBtn, active && styles.activeLang]}
              activeOpacity={0.8}
            >
              <Text style={styles.langText}>{l.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={styles.continueBtn}
        onPress={onContinue}
        activeOpacity={0.9}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f6fff6",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1b5e20",
    textAlign: "center",
  },
  subtitle: {
    color: "#556",
    marginTop: 6,
    marginBottom: 18,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    marginTop: 20,
  },
  langBtn: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#b3d8b3",
    marginHorizontal: 6,
    backgroundColor: "white",
    minWidth: 96,
    alignItems: "center",
  },
  activeLang: {
    backgroundColor: "#cfeccf",
    borderColor: "#2e7d32",
  },
  langText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1b5e20",
  },
  continueBtn: {
    marginTop: 30,
    backgroundColor: "#2e7d32",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  continueText: {
    color: "white",
    fontSize: 18,
    fontWeight: "800",
  },
});
    