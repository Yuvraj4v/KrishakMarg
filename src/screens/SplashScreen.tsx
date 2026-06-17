// src/screens/SplashScreen.tsx
import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function SplashScreen() {
  const navigation = useNavigation<any>();

  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 50,
        useNativeDriver: true,
      }),
    ]);

    animation.start(() => {
      // small delay so animation finishes nicely
      setTimeout(() => {
        navigation.replace("Language");
      }, 600);
    });

    return () => {
      // stop to avoid double transitions when unmounted
      animation.stop();
    };
  }, [fade, scale, navigation]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require("../assets/logo.png")}
        style={[styles.logo, { opacity: fade, transform: [{ scale }] }]}
      />

      <Animated.Text style={[styles.text, { opacity: fade }]}>
        Krishak Marg
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2e7d32", // dark green (kept)
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 20,
  },
  text: {
    fontSize: 30,
    fontWeight: "800",
    color: "white",
  },
});
