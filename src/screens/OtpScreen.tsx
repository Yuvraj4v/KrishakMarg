// src/screens/OtpScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useLanguage } from "../contexts/LanguageContext";

export default function OtpScreen() {
  const { t } = useLanguage();
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const mobile = route.params?.mobile;
  const generatedOtp = route.params?.generatedOtp; // from LoginScreen mock

  const [entered, setEntered] = useState("");

  function verify() {
    if (entered === generatedOtp) {
      // we will replace to Tabs and open Home with profile (Profile setup will call same)
      navigation.replace("ProfileSetup", { mobile });
    } else {
      Alert.alert(t("error"), t("wrongOtp"));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("verifyOtp")}</Text>

      <TextInput
        style={styles.input}
        placeholder={t("enterOtp")}
        placeholderTextColor="#777"
        keyboardType="number-pad"
        maxLength={4}
        value={entered}
        onChangeText={setEntered}
      />

      <TouchableOpacity style={styles.button} onPress={verify}>
        <Text style={styles.btnText}>{t("verify")}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6fff6",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1b5e20",
  },
  input: {
    width: "80%",
    padding: 14,
    borderWidth: 1,
    borderColor: "#cfe3d0",
    borderRadius: 10,
    marginVertical: 20,
    backgroundColor: "white",
    textAlign: "center",
    fontSize: 18,
    letterSpacing: 4,
    color: "#000",
  },
  button: {
    backgroundColor: "#2e7d32",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: {
    color: "white",
    fontWeight: "800",
    fontSize: 18,
  },
});
