// src/components/AnimatedButton.tsx
import React, { useRef } from "react";
import { TouchableWithoutFeedback, Animated, ViewStyle, Text, StyleSheet } from "react-native";
import theme from "../constants/theme";

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
};

export default function AnimatedButton({ children, onPress, style }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  function handlePressIn() {
    Animated.timing(scale, { toValue: 0.96, duration: theme.animation.fast, useNativeDriver: true }).start();
  }
  function handlePressOut() {
    Animated.timing(scale, { toValue: 1, duration: theme.animation.normal, useNativeDriver: true }).start();
    if (onPress) onPress();
  }

  return (
    <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[styles.btn, style, { transform: [{ scale }] }]}>
        <Text style={styles.text as any}>{children}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.md,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: theme.elevation.card,
  },
  text: { color: theme.colors.surface, fontWeight: "800", fontSize: 16 },
});
