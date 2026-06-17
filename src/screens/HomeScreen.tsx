// src/screens/HomeScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

import NotificationBell from "../components/NotificationBell";
import NotificationPanel from "../components/NotificationPanel";
import AdvisoryCard from "../components/AdvisoryCard";

import { useLanguage } from "../contexts/LanguageContext";

export default function HomeScreen() {
  const { t } = useLanguage();
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const profile = route.params?.profile;

  const [notifs] = useState<string[]>([
    t("notif_rain"),
    t("notif_subsidy"),
  ]);

  const [showPanel, setShowPanel] = useState(false);

  // -------- STATIC WEATHER --------
  const weather = {
    temp: 25,
    humidity: 55,
  };

  // -------- 100% STATIC ADVISORY --------
  const staticAdvisory = [
    {
      title: t("tip") + " 1",
      desc: t("advice1") || "Use organic fertilizers regularly.",
    },
    {
      title: t("tip") + " 2",
      desc: t("advice2") || "Keep soil moisture balanced.",
    },
    {
      title: t("tip") + " 3",
      desc: t("advice3") || "Store grains in moisture-free places.",
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#f6fff6" }}>
      
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>{t("appName")}</Text>

        <NotificationBell
          count={notifs.length}
          onPress={() => setShowPanel(true)}
        />
      </View>

      <NotificationPanel
        visible={showPanel}
        notifications={notifs}
        onClose={() => setShowPanel(false)}
      />

      {/* MAIN UI */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
      >

        <Text style={styles.header}>🌾 {t("appName")}</Text>
        <Text style={styles.sub}>{t("home_tagline")}</Text>

        {profile && (
          <Text style={styles.profileText}>
            {t("welcome")}, {profile.name} — {profile.village}
          </Text>
        )}

        {/* STATIC WEATHER CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t("weather")}</Text>
          <Text style={styles.cardText}>
            {t("temperature")}: {weather.temp}°C
          </Text>
          <Text style={styles.cardText}>
            {t("humidity")}: {weather.humidity}%
          </Text>
        </View>

        {/* STATIC ADVISORY */}
        <Text style={styles.sectionTitle}>🌾 {t("advisory")}</Text>

        {staticAdvisory.map((item, i) => (
          <AdvisoryCard key={i} title={item.title} description={item.desc} />
        ))}

        {/* SCHEMES */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Schemes")}
        >
          <Text style={styles.cardTitle}>📰 {t("schemesTitle")}</Text>
          <Text style={styles.cardText}>{t("scheme_list")}</Text>
        </TouchableOpacity>

        {/* CHATBOT */}
        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => navigation.navigate("Chatbot")}
        >
          <Text style={styles.chatText}>💬 {t("chatbot_button")}</Text>
        </TouchableOpacity>

        {/* FAQ */}
        <TouchableOpacity
          style={styles.faqBtn}
          onPress={() => navigation.navigate("FAQ")}
        >
          <Text style={styles.faqText}>❓ {t("faq")}</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  headerRow: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#e7f5e6",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 4,
  },

  title: { fontSize: 24, fontWeight: "800", color: "#1b5e20" },
  header: { fontSize: 28, fontWeight: "800", color: "#1b5e20", marginTop: 10 },
  sub: { fontSize: 14, color: "#455" },

  profileText: {
    marginTop: 10,
    color: "#1b5e20",
    fontSize: 16,
    fontWeight: "600",
  },

  sectionTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "800",
    color: "#1b5e20",
  },

  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    elevation: 2,
  },

  cardTitle: { fontWeight: "800", fontSize: 18, color: "#1b5e20" },
  cardText: { marginTop: 6, color: "#333" },

  chatBtn: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#2e7d32",
    borderRadius: 12,
    alignItems: "center",
  },

  chatText: { color: "white", fontSize: 16, fontWeight: "700" },

  faqBtn: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#1b5e20",
    borderRadius: 12,
    alignItems: "center",
  },

  faqText: { color: "white", fontSize: 16, fontWeight: "700" },
});
