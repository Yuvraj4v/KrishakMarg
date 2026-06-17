import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { reverseGeocode } from "../services/geocodingService";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useLanguage } from "../contexts/LanguageContext";

type RootStackParamList = {
  ProfileSetup: { village: string };
};

type NavProp = NativeStackNavigationProp<RootStackParamList, "ProfileSetup">;

export default function MapLocationScreen() {
  const navigation = useNavigation<NavProp>();
  const { t } = useLanguage();      // ✔ MULTI-LANGUAGE

  const [pin, setPin] = useState({
    latitude: 30.75,
    longitude: 76.78,
  });

  const [address, setAddress] = useState(t("movePin"));   // 🔥 TRANSLATED

  async function fetchAddress(lat: number, lon: number) {
    const data = await reverseGeocode(lat, lon);
    setAddress(data?.village || data?.city || t("unknownLocation")); // 🔥 TRANSLATED
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: pin.latitude,
          longitude: pin.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        onPress={(e) => {
          const { latitude, longitude } = e.nativeEvent.coordinate;
          setPin({ latitude, longitude });
          fetchAddress(latitude, longitude);
        }}
      >
        <Marker coordinate={pin} />
      </MapView>

      <View style={styles.bottomCard}>
        <Text style={styles.addr}>{address}</Text>

        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() =>
            navigation.navigate("ProfileSetup", { village: address })
          }
        >
          <Text style={styles.saveText}>{t("saveLocation")}</Text>  
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  bottomCard: {
    position: "absolute",
    bottom: 10,
    left: 20,
    right: 20,
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    elevation: 4,
  },
  addr: { fontSize: 16, fontWeight: "700", color: "#1b5e20" },
  saveBtn: {
    marginTop: 12,
    backgroundColor: "#2e7d32",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveText: { color: "white", fontWeight: "800", fontSize: 16 },
});
