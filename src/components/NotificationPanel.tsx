import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from "react-native";


export default function NotificationPanel({ visible, notifications, onClose }: any) {
return (
<Modal visible={visible} transparent animationType="slide">
<View style={styles.overlay}>
<View style={styles.panel}>
<Text style={styles.title}>Notifications</Text>


<ScrollView style={{ maxHeight: 300 }}>
{notifications.map((n: string, i: number) => (
<View key={i} style={styles.item}>
<Text style={styles.itemText}>{n}</Text>
</View>
))}
</ScrollView>


<TouchableOpacity style={styles.closeBtn} onPress={onClose}>
<Text style={styles.closeText}>Close</Text>
</TouchableOpacity>
</View>
</View>
</Modal>
);
}


const styles = StyleSheet.create({
overlay: {
flex: 1,
backgroundColor: "rgba(0,0,0,0.4)",
justifyContent: "center",
alignItems: "center",
},
panel: {
width: "85%",
backgroundColor: "white",
borderRadius: 12,
padding: 16,
},
title: { fontSize: 20, fontWeight: "800", color: "#1b5e20" },
item: {
padding: 10,
borderBottomWidth: 1,
borderColor: "#eee",
},
itemText: { color: "#333" },
closeBtn: {
backgroundColor: "#2e7d32",
padding: 12,
marginTop: 10,
borderRadius: 10,
alignItems: "center",
},
closeText: { color: "white", fontSize: 16, fontWeight: "700" },
});