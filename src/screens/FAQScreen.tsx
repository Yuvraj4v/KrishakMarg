// src/screens/FAQScreen.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { useLanguage } from "../contexts/LanguageContext";

// Enable animation on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function FAQScreen() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Build FAQs from translation JSON
  const faqs = Array.from({ length: 10 }, (_, i) => {
    const qKey = `faq${i + 1}_q`;
    const aKey = `faq${i + 1}_a`;
    return {
      q: t(qKey) !== qKey ? t(qKey) : `FAQ ${i + 1} question`,
      a: t(aKey) !== aKey ? t(aKey) : `FAQ ${i + 1} answer`,
    };
  });

  function toggle(i: number) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{t("faq")}</Text>

        {faqs.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.card}
            onPress={() => toggle(i)}
            activeOpacity={0.85}
          >
            <View style={styles.row}>
              <Text style={styles.q}>{item.q}</Text>

              {/* Unicode Icon Instead of AntDesign */}
              <Text style={styles.icon}>
                {openIndex === i ? "－" : "＋"}
              </Text>
            </View>

            {openIndex === i && <Text style={styles.a}>{item.a}</Text>}
          </TouchableOpacity>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f6fff6",
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    color: "#1b5e20",
    fontWeight: "800",
    marginBottom: 12,
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 10,
    marginVertical: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  q: {
    flex: 1,
    fontWeight: "800",
    fontSize: 16,
    color: "#1b5e20",
  },
  icon: {
    fontSize: 24,
    color: "#1b5e20",
    width: 30,
    textAlign: "center",
    fontWeight: "900",
  },
  a: {
    marginTop: 10,
    color: "#333",
    lineHeight: 20,
  },
});
