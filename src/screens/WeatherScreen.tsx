import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { getWeather } from "../services/weatherService";
import { useLanguage } from "../contexts/LanguageContext";

export default function WeatherScreen() {
  const { t } = useLanguage();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // STATIC COORDINATES (Punjab - Chandigarh)
  const LAT = 30.75;
  const LON = 76.78;

  useEffect(() => {
    async function load() {
      try {
        const w = await getWeather(LAT, LON);
        setData(w);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading)
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text>{t("loading")}</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🌤 {t("weather")}</Text>
      <Text style={styles.temp}>{Math.round(data.main.temp)}°C</Text>
      <Text style={styles.info}>{t("humidity")}: {data.main.humidity}%</Text>
      <Text style={styles.info}>{t("wind")}: {data.wind.speed} km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, alignItems: "center", paddingTop: 40 },
  header: { fontSize: 26, fontWeight: "800", color: "#1b5e20" },
  temp: { fontSize: 60, fontWeight: "800", marginTop: 20, color: "#2e7d32" },
  info: { fontSize: 18, marginTop: 8 },
});
