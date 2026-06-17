// src/components/NotificationBell.tsx
import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  onPress?: () => void;
  count?: number;
};

export default function NotificationBell({ onPress, count = 0 }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrap}>
      <View style={styles.bell}>
        {/* simple bell icon using emoji — replace with vector icon if available */}
        <Text style={styles.bellText}>🔔</Text>
      </View>

      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  bell: { alignItems: "center", justifyContent: "center" },
  bellText: { fontSize: 20 },
  badge: {
    position: "absolute",
    right: -4,
    top: -6,
    backgroundColor: "#e53935",
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: "white", fontSize: 11, fontWeight: "700" },
});
