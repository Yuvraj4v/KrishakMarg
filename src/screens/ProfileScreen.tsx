import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const { profile, setProfile } = useAuth();
  const { t } = useLanguage();
  const navigation = useNavigation<any>();

  // LOGOUT
  async function logout() {
    await AsyncStorage.removeItem("USER_PROFILE");
    setProfile(null);
    navigation.replace("Login");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("profile")}</Text>

      {profile ? (
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.key}>{t("fullName")}</Text>
            <Text style={styles.value}>{profile.name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>{t("village")}</Text>
            <Text style={styles.value}>{profile.village}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>{t("land")}</Text>
            <Text style={styles.value}>{profile.land} acres</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>{t("mainCrop")}</Text>
            <Text style={styles.value}>{profile.crop}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>{t("soilType")}</Text>
            <Text style={styles.value}>{profile.soil}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>{t("irrigationType")}</Text>
            <Text style={styles.value}>{profile.irrigation}</Text>
          </View>
        </View>
      ) : (
        <Text style={styles.noProfile}>{t("noProfileSaved")}</Text>
      )}

      {/* ✔ EDIT PROFILE BUTTON */}
      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => navigation.navigate("ProfileSetup", { edit: true })}
      >
        <Text style={styles.editText}>✏️ {t("editProfile") ?? "Edit Profile"}</Text>
      </TouchableOpacity>

      {/* ✔ CHANGE LANGUAGE BUTTON */}
      <TouchableOpacity
        style={styles.langBtn}
        onPress={() => navigation.navigate("Language")}
      >
        <Text style={styles.langText}>🌐 {t("changeLanguage") ?? "Change Language"}</Text>
      </TouchableOpacity>

      {/* LOGOUT BUTTON */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6fff6",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#1b5e20",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    elevation: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#e0e0e0",
  },

  key: {
    fontSize: 17,
    fontWeight: "800",
    color: "#388e3c",
  },

  value: {
    fontSize: 17,
    fontWeight: "600",
    color: "#424242",
  },

  noProfile: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
    fontSize: 16,
  },

  editBtn: {
    marginTop: 25,
    backgroundColor: "#2e7d32",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  editText: {
    color: "white",
    fontSize: 18,
    fontWeight: "800",
  },

  langBtn: {
    marginTop: 15,
    backgroundColor: "#1b5e20",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  langText: {
    color: "white",
    fontSize: 18,
    fontWeight: "800",
  },

  logoutBtn: {
    marginTop: 25,
    backgroundColor: "#d32f2f",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  logoutText: {
    color: "white",
    fontSize: 18,
    fontWeight: "900",
  },
});
