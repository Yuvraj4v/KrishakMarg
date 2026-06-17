// src/components/HeaderBar.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import theme from "../constants/theme";

type Props = {
  title: string;
  subtitle?: string;
  notifCount?: number;
  onPressBell?: () => void;
};

export default function HeaderBar({ title, subtitle, notifCount = 0, onPressBell }: Props) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <TouchableOpacity style={styles.bell} onPress={onPressBell}>
        <Text style={{ fontSize: 18 }}>🔔</Text>
        {notifCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notifCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { color: theme.colors.surface, fontSize: 18, fontWeight: "800" },
  subtitle: { color: theme.colors.accent, fontSize: 12, marginTop: 2 },
  bell: { padding: 8 },
  badge: {
    position: "absolute",
    right: -2,
    top: -2,
    backgroundColor: theme.colors.danger,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  badgeText: { color: "#fff", fontSize: 10 },
});
