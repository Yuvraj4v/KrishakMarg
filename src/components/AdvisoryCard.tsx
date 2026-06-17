import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";


export default function AdvisoryCard({ title, description }: any) {
const scale = new Animated.Value(0.9);
const fade = new Animated.Value(0);


React.useEffect(() => {
Animated.parallel([
Animated.spring(scale, {
toValue: 1,
useNativeDriver: true,
}),
Animated.timing(fade, {
toValue: 1,
duration: 300,
useNativeDriver: true,
}),
]).start();
}, []);


return (
<Animated.View style={[styles.card, { opacity: fade, transform: [{ scale }] }]}>
<Text style={styles.title}>{title}</Text>
<Text style={styles.desc}>{description}</Text>
</Animated.View>
);
}


const styles = StyleSheet.create({
card: {
backgroundColor: "white",
padding: 14,
borderRadius: 12,
marginVertical: 10,
elevation: 2,
},
title: {
fontWeight: "800",
fontSize: 16,
color: "#1b5e20",
},
desc: {
marginTop: 6,
color: "#333",
},
});