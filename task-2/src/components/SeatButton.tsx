import React, { useEffect } from "react";
import { Text, StyleSheet, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Seat, SEAT_TYPE_COLORS } from "../data/mockWagon";
import { useWagonStore } from "../store/wagonStore";

interface Props {
  seat: Seat;
  size?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function SeatButton({ seat, size = 36 }: Props) {
  const { toggleSeat, isSelected, canSelect } = useWagonStore();
  const selected = isSelected(seat.id);
  const isTaken = seat.status === "taken";

  const scale = useSharedValue(1);
  const progress = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(selected ? 1 : 0, {
      damping: 14,
      stiffness: 180,
    });
  }, [selected]);

  const animatedStyle = useAnimatedStyle(() => {
    const bg = interpolateColor(
      progress.value,
      [0, 1],
      [isTaken ? "#cfd8dc" : "#e8eaf6", SEAT_TYPE_COLORS[seat.type]],
    );
    return {
      transform: [{ scale: scale.value }],
      backgroundColor: bg,
    };
  });

  const handlePress = async () => {
    if (isTaken) return;

    const toggled = toggleSeat(seat.id);

    if (toggled) {
      if (selected) {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      scale.value = withSequence(
        withTiming(0.85, { duration: 80 }),
        withSpring(1, { damping: 10, stiffness: 300 }),
      );
    } else {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      scale.value = withSequence(
        withTiming(1.1, { duration: 60 }),
        withTiming(0.95, { duration: 60 }),
        withSpring(1, { damping: 12 }),
      );
    }
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.seat,
        { width: size, height: size, borderRadius: size * 0.22 },
        animatedStyle,
        isTaken && styles.taken,
      ]}
    >
      <Text
        style={[
          styles.label,
          { fontSize: size < 30 ? 7 : 9 },
          (selected || isTaken) && styles.labelLight,
        ]}
        numberOfLines={1}
      >
        {seat.number}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  seat: {
    alignItems: "center",
    justifyContent: "center",
    margin: 2,
    borderWidth: 1.5,
    borderColor: "rgba(0,0,0,0.06)",
  },
  taken: {
    opacity: 0.55,
  },
  label: {
    fontWeight: "700",
    color: "#546e7a",
  },
  labelLight: {
    color: "#fff",
  },
});
