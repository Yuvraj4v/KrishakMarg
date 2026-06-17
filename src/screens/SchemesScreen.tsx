import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  ScrollView,
} from "react-native";

import { useLanguage } from "../contexts/LanguageContext";

// Enable LayoutAnimation on Android
if (Platform.OS === "android") {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export default function SchemesScreen() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  const schemes = [
    { name: t("scheme1_name"), details: t("scheme1_details") },
    { name: t("scheme2_name"), details: t("scheme2_details") },
    { name: t("scheme3_name"), details: t("scheme3_details") },
    { name: t("scheme4_name"), details: t("scheme4_details") },
    { name: t("scheme5_name"), details: t("scheme5_details") },
  ];

  function toggle(i: number) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen(open === i ? null : i);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{t("schemesTitle")}</Text>

      {schemes.map((s, i) => (
        <TouchableOpacity
          key={i}
          style={styles.card}
          onPress={() => toggle(i)}
          activeOpacity={0.8}
        >
          <Text style={styles.schemeName}>{s.name}</Text>

          {open === i && <Text style={styles.schemeDetails}>{s.details}</Text>}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f6fff6",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1b5e20",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    elevation: 3,
  },
  schemeName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2e7d32",
  },
  schemeDetails: {
    marginTop: 10,
    color: "#333",
    fontSize: 15,
    lineHeight: 20,
  },
});
