import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLanguage } from "../contexts/LanguageContext";

export default function MandiScreen() {
  const { t } = useLanguage(); // ✅ MULTILANGUAGE ENABLED

  const mandi = [
    { crop: t("wheat"), price: "₹2300", trend: "↑" },
    { crop: t("rice"), price: "₹2800", trend: "→" },
    { crop: t("cotton"), price: "₹4200", trend: "↓" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🌿 {t("mandiRates")}</Text>

      {mandi.map((m, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.crop}>{m.crop}</Text>
          <Text style={styles.price}>{m.price}</Text>
          <Text style={styles.trend}>{m.trend}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6fff6",
    padding: 16,
  },

  header: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1b5e20",
  },

  card: {
    backgroundColor: "white",
    marginTop: 14,
    padding: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  crop: {
    fontSize: 18,
    fontWeight: "700",
  },

  price: {
    fontSize: 16,
    color: "#2e7d32",
  },

  trend: {
    fontSize: 18,
  },
});
