import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
} from "react-native";
import { useNotifications } from "../contexts/NotificationContext";

export default function NotificationModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { notifications, clearNotifications } = useNotifications();
  const slide = new Animated.Value(visible ? 0 : -300);

  React.useEffect(() => {
    Animated.timing(slide, {
      toValue: visible ? 0 : -300,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  return (
    <Animated.View style={[styles.modal, { transform: [{ translateY: slide }] }]}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Notifications</Text>

        <TouchableOpacity onPress={clearNotifications}>
          <Text style={styles.clear}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ maxHeight: 260 }}>
        {notifications.length === 0 ? (
          <Text style={styles.empty}>No notifications</Text>
        ) : (
          notifications.map((n: string, i: number) => (
            <View key={i} style={styles.item}>
              <Text style={styles.msg}>{n}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
        <Text style={styles.closeText}>Close</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  modal: {
    position: "absolute",
    width: "100%",
    top: 0,
    backgroundColor: "white",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    padding: 16,
    elevation: 10,
    zIndex: 999,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  title: { fontSize: 20, fontWeight: "800", color: "#1b5e20" },
  clear: { color: "red", fontSize: 14 },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  msg: { color: "#333" },
  empty: { textAlign: "center", padding: 20, color: "#666" },
  closeBtn: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#2e7d32",
    borderRadius: 12,
    alignItems: "center",
  },
  closeText: { color: "white", fontWeight: "800" },
});

