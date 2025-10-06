import React, { memo } from "react";
import {
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import * as Haptics from "expo-haptics";

type Digit =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "C"
  | "÷"
  | "x"
  | "-"
  | "+"
  | "="
  | "+/-"
  | "del"
  | ".";

export interface FABProps
  extends Omit<PressableProps, "onPress" | "children" | "style"> {
    digit: Digit; // dígito que emite
    onKey: (digit: Digit) => void; // callback
    label?: string; // por si quieres mostrar algo distinto
    size?: number; // diámetro (circular) o alto (extendido)
    extended?: boolean; // para el "0" ancho doble
    bg?: string; // color de fondo (default pensado para fondo negro)
    color?: string; // color de texto
    style?: ViewStyle;
}

const FAB = memo(function FAB({
  digit,
  onKey,
  label,
  size = 64,
  extended = false,
  bg = "#2f2f2f",
  color = "#ffffff",
  style,
    ...rest
  }: FABProps) {
  const shape: ViewStyle = extended
    ? { flex: 2, height: size, borderRadius: size / 1, aspectRatio: 2 / 1 }
    : { flex: 1, height: size, borderRadius: size / 1, aspectRatio: 1 / 1 };

  const handlePress = () => {
    // Vibración diferenciada por tipo de tecla
    if (digit.match(/[+\-x÷=]/)) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (digit === "C") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    onKey(digit);
  };

  return (
    <Pressable
      onPress={handlePress}
      android_ripple={{ color: "rgba(255,255,255,0.15)", borderless: false }}
      style={[styles.base, shape, { backgroundColor: bg }, style]}
      {...rest}
    >
      <Text
        style={[styles.label, { color, fontSize: Math.min(22, size * 0.35) }]}
      >
        {label ?? digit}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  label: {
    fontWeight: "600",
  },
});

export default FAB;
