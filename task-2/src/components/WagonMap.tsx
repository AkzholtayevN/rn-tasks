import React, { useRef } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  clamp,
} from "react-native-reanimated";
import {
  PinchGestureHandler,
  PanGestureHandler,
  State,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import { useWagonStore } from "../store/wagonStore";
import { SeatButton } from "./SeatButton";
import { Seat } from "../data/mockWagon";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const MAP_WIDTH = SCREEN_WIDTH * 2.4;
const SEAT_SIZE = 40;
const COMP_GAP = 8;
const COMP_WIDTH = SEAT_SIZE * 2 + COMP_GAP + 20;
const SIDE_WIDTH = SEAT_SIZE + 24;

const MIN_SCALE = 0.5;
const MAX_SCALE = 2.2;

function Compartment({
  number,
  mainSeats,
  sideSeats,
}: {
  number: number;
  mainSeats: Seat[];
  sideSeats: Seat[];
}) {
  const lowerLeft = mainSeats.find(
    (s) => s.type === "lower" && mainSeats.indexOf(s) % 2 === 0,
  );
  const upperLeft = mainSeats.find(
    (s) => s.type === "upper" && mainSeats.indexOf(s) % 2 === 1,
  );
  const lowers = mainSeats.filter((s) => s.type === "lower");
  const uppers = mainSeats.filter((s) => s.type === "upper");

  const sideLower = sideSeats.find((s) => s.type === "side_lower");
  const sideUpper = sideSeats.find((s) => s.type === "side_upper");

  return (
    <View style={styles.compartment}>
      <Text style={styles.compNum}>{number}</Text>

      <View style={styles.mainBerths}>
        <View style={styles.berthCol}>
          {lowers[0] && <SeatButton seat={lowers[0]} size={SEAT_SIZE} />}
          {uppers[0] && <SeatButton seat={uppers[0]} size={SEAT_SIZE} />}
        </View>
        <View style={styles.berthDivider} />
        <View style={styles.berthCol}>
          {lowers[1] && <SeatButton seat={lowers[1]} size={SEAT_SIZE} />}
          {uppers[1] && <SeatButton seat={uppers[1]} size={SEAT_SIZE} />}
        </View>
      </View>

      <View style={styles.sideBerths}>
        {sideLower && <SeatButton seat={sideLower} size={SEAT_SIZE - 4} />}
        {sideUpper && <SeatButton seat={sideUpper} size={SEAT_SIZE - 4} />}
      </View>
    </View>
  );
}

export function WagonMap() {
  const { carriage } = useWagonStore();

  const pinchRef = useRef(null);
  const panRef = useRef(null);

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const pinchHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scale.value = clamp(savedScale.value * event.scale, MIN_SCALE, MAX_SCALE);
    },
    onEnd: () => {
      savedScale.value = scale.value;
      if (scale.value < 0.8) {
        scale.value = withSpring(1, { damping: 14 });
        savedScale.value = 1;
      }
    },
  });

  const panHandler = useAnimatedGestureHandler({
    onStart: () => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    },
    onActive: (event) => {
      translateX.value = savedTranslateX.value + event.translationX;
      translateY.value = savedTranslateY.value + event.translationY;
    },
    onEnd: () => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const compartments = Array.from({ length: 8 }, (_, i) => {
    const comp = i + 1;
    const mainSeats = carriage.seats.filter(
      (s) =>
        s.compartment === comp && (s.type === "lower" || s.type === "upper"),
    );
    const sideSeats = carriage.seats.filter(
      (s) =>
        s.compartment === comp &&
        (s.type === "side_lower" || s.type === "side_upper"),
    );
    return { comp, mainSeats, sideSeats };
  });

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <PanGestureHandler
        ref={panRef}
        simultaneousHandlers={pinchRef}
        onGestureEvent={panHandler}
        minPointers={1}
        maxPointers={2}
      >
        <Animated.View style={styles.gestureRoot}>
          <PinchGestureHandler
            ref={pinchRef}
            simultaneousHandlers={panRef}
            onGestureEvent={pinchHandler}
          >
            <Animated.View style={[styles.mapContainer, animatedStyle]}>
              <View style={styles.wagonShell}>
                <View style={styles.wagonEnd}>
                  <Text style={styles.wagonEndText}>🚂</Text>
                </View>

                <View style={styles.wagonBody}>
                  <View style={styles.aisleLabels}>
                    <Text style={styles.aisleLabel}>Нижние / Верхние</Text>
                    <Text style={styles.aisleLabel}>Боковые</Text>
                  </View>

                  <View style={styles.compartmentsRow}>
                    {compartments.map(({ comp, mainSeats, sideSeats }) => (
                      <Compartment
                        key={comp}
                        number={comp}
                        mainSeats={mainSeats}
                        sideSeats={sideSeats}
                      />
                    ))}
                  </View>
                </View>

                <View style={styles.wagonEnd}>
                  <Text style={styles.wagonEndText}>🚃</Text>
                </View>
              </View>
            </Animated.View>
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: {
    flex: 1,
    overflow: "hidden",
  },
  mapContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  wagonShell: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e8eaf6",
    borderRadius: 24,
    padding: 12,
    borderWidth: 2,
    borderColor: "#c5cae9",
  },
  wagonEnd: {
    width: 40,
    alignItems: "center",
  },
  wagonEndText: {
    fontSize: 28,
  },
  wagonBody: {
    gap: 8,
  },
  aisleLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  aisleLabel: {
    fontSize: 9,
    color: "#78909c",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  compartmentsRow: {
    flexDirection: "row",
    gap: 6,
  },
  compartment: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 6,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    gap: 4,
  },
  compNum: {
    fontSize: 9,
    fontWeight: "700",
    color: "#9e9e9e",
    textTransform: "uppercase",
  },
  mainBerths: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  berthCol: {
    gap: 3,
  },
  berthDivider: {
    width: 3,
    height: SEAT_SIZE * 2 + 6,
    backgroundColor: "#e8eaf6",
    borderRadius: 2,
    marginHorizontal: 1,
  },
  sideBerths: {
    borderTopWidth: 1.5,
    borderTopColor: "#e0e0e0",
    paddingTop: 4,
    gap: 3,
    alignItems: "center",
  },
});
