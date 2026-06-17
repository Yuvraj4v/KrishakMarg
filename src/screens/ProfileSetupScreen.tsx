// src/screens/ProfileSetupScreen.tsx
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  PermissionsAndroid,
  Platform,
  View,
} from "react-native";

import Geolocation from "react-native-geolocation-service";
import { reverseGeocode } from "../services/geocodingService";
import { getWeather } from "../services/weatherService";   
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";   


export default function ProfileSetupScreen() {
  const navigation = useNavigation<any>();
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [village, setVillage] = useState("");

  const [weatherData, setWeatherData] = useState<any>(null);

  const [land, setLand] = useState("");
  const [crop, setCrop] = useState("");
  const [soil, setSoil] = useState("");
  const [irrigation, setIrrigation] = useState("");

  const [autoLoading, setAutoLoading] = useState(false);
  const { setProfile } = useAuth();  


  async function requestPermission() {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      ]);

      return (
        granted["android.permission.ACCESS_FINE_LOCATION"] === "granted" &&
        granted["android.permission.ACCESS_COARSE_LOCATION"] === "granted"
      );
    }
    return true;
  }

  async function autoLocation() {
    const ok = await requestPermission();
    if (!ok) {
      Alert.alert(t("error"), t("locationDenied"));
      return;
    }

    setAutoLoading(true);

    Geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;

          const locationData = await reverseGeocode(latitude, longitude);
          if (locationData?.village) setVillage(locationData.village);
          else if (locationData?.city) setVillage(locationData.city);
          else setVillage(t("unknownLocation"));

          const w = await getWeather(latitude, longitude);
          setWeatherData(w);

        } catch (e) {
          Alert.alert(t("error"), "Location or Weather fetch failed");
        } finally {
          setAutoLoading(false);
        }
      },
      (err) => {
        Alert.alert(t("error"), err.message);
        setAutoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }

async function next() {
  if (!name || !village || !land) {
    Alert.alert(t("missing"), t("fillRequired"));
    return;
  }

  const profile = {
    name,
    village,
    land,
    crop,
    soil,
    irrigation,
    weather: weatherData,
  };

  await AsyncStorage.setItem("USER_PROFILE", JSON.stringify(profile));

  setProfile(profile);   // ✅ IMPORTANT — update global AuthContext

  navigation.replace("Tabs");
}


  return (
    <ScrollView style={styles.wrapper}>
      <View style={styles.container}>

        <Text style={styles.title}>{t("profileSetup")}</Text>

        <TextInput
          style={styles.input}
          placeholder={t("fullName")}
          placeholderTextColor="#777"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder={t("village")}
          placeholderTextColor="#777"
          value={village}
          onChangeText={setVillage}
        />

        <TouchableOpacity style={styles.autoBtn} onPress={autoLocation}>
          {autoLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.autoText}>{t("autoDetect")}</Text>
          )}
        </TouchableOpacity>

        {/* Weather Box */}
        {weatherData && (
          <View style={styles.weatherBox}>
            <Text style={styles.wText}>
              {t("temperature")}: {Math.round(weatherData?.main?.temp)}°C
            </Text>
            <Text style={styles.wText}>
              {t("humidity")}: {weatherData?.main?.humidity}%
            </Text>
            <Text style={styles.wText}>
              {t("wind")}: {weatherData?.wind?.speed} km/h
            </Text>
          </View>
        )}

        <TextInput
          style={styles.input}
          placeholder={t("land")}
          placeholderTextColor="#777"
          keyboardType="decimal-pad"
          value={land}
          onChangeText={setLand}
        />

        <TextInput
          style={styles.input}
          placeholder={t("mainCrop")}
          placeholderTextColor="#777"
          value={crop}
          onChangeText={setCrop}
        />

        <TextInput
          style={styles.input}
          placeholder={t("soilType")}
          placeholderTextColor="#777"
          value={soil}
          onChangeText={setSoil}
        />

        <TextInput
          style={styles.input}
          placeholder={t("irrigationType")}
          placeholderTextColor="#777"
          value={irrigation}
          onChangeText={setIrrigation}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={next}>
          <Text style={styles.saveText}>{t("saveContinue")}</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#f6fff6",
  },

  container: {
    padding: 20,
    paddingBottom: 50,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1b5e20",
    marginBottom: 14,
    textAlign: "center",
  },

  input: {
    width: "100%",
    padding: 14,
    backgroundColor: "white",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d4e8d4",
    marginTop: 14,
    fontSize: 16,
    color: "#000",
  },

  autoBtn: {
    width: "100%",
    padding: 14,
    marginTop: 12,
    borderRadius: 12,
    backgroundColor: "#2e7d32",
    alignItems: "center",
  },

  autoText: { color: "white", fontWeight: "700" },

  weatherBox: {
    marginTop: 16,
    backgroundColor: "#e8ffe8",
    padding: 14,
    borderRadius: 12,
  },

  wText: {
    fontSize: 16,
    color: "#1b5e20",
    marginBottom: 4,
  },

  saveBtn: {
    backgroundColor: "#1b5e20",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 30,
  },

  saveText: { color: "white", fontWeight: "800", fontSize: 18 },
});
