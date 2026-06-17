// src/screens/LoginScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "../contexts/LanguageContext";

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const { t } = useLanguage();
  const [phone, setPhone] = useState("");

  function makeOTP() {
    return Math.floor(1000 + Math.random() * 9000).toString(); // 4 digit
  }

  function sendOTP(type: "sms" | "whatsapp") {
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      Alert.alert(t("invalid"), t("enterValidPhone"));
      return;
    }

    const generatedOtp = makeOTP();
    // dev: show the OTP in alert/log so you can test
    Alert.alert(t("OTP:"), `${t("Your Mock otp is:")} ${generatedOtp}`);

    // navigate and pass OTP for mocking
    navigation.navigate("Otp", { mobile: phone, generatedOtp, type });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("login")}</Text>

      <TextInput
        placeholder={t("enterMobile")}
        placeholderTextColor="#888"
        style={styles.input}
        keyboardType="number-pad"
        value={phone}
        onChangeText={setPhone}
      />

      <TouchableOpacity style={styles.button} onPress={() => sendOTP("sms")}>
        <Text style={styles.btnText}>{t("sendOtp")}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.whatsappBtn]}
        onPress={() => sendOTP("whatsapp")}
      >
        <Text style={styles.btnText}>{t("sendWhatsappOtp")}</Text>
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
  },
  title: {
    fontSize: 30,
    color: "#1b5e20",
    fontWeight: "800",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    padding: 14,
    backgroundColor: "white",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#cfe3d0",
    marginBottom: 20,
    color: "#000",
  },
  button: {
    width: "80%",
    padding: 14,
    backgroundColor: "#2e7d32",
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  whatsappBtn: {
    backgroundColor: "#25D366",
  },
  btnText: {
    color: "white",
    fontWeight: "800",
    fontSize: 16,
  },
});
