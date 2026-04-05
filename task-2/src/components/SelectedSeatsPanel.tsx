import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  useEffect,
} from "react-native-reanimated";
import { useWagonStore } from "../store/wagonStore";
import { SEAT_TYPE_LABELS, SEAT_TYPE_COLORS } from "../data/mockWagon";

const MAX_SEATS = 4;

export function SelectedSeatsPanel() {
  const { getSelectedSeats, totalPrice, clearSelection, carriage, canSelect } =
    useWagonStore();
  const selectedSeats = getSelectedSeats();
  const count = selectedSeats.length;

  const height = useSharedValue(count > 0 ? 1 : 0);
  const panelStyle = useAnimatedStyle(() => ({
    opacity: height.value,
    transform: [
      { translateY: withSpring(count > 0 ? 0 : 40, { damping: 16 }) },
    ],
  }));

  return (
    <Animated.View style={[styles.panel, panelStyle]}>
      <View style={styles.legendRow}>
        {(["lower", "upper", "side_lower", "side_upper"] as const).map((t) => (
          <View key={t} style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: SEAT_TYPE_COLORS[t] },
              ]}
            />
            <Text style={styles.legendText}>{SEAT_TYPE_LABELS[t]}</Text>
            <Text style={styles.legendPrice}>${carriage.priceByType[t]}</Text>
          </View>
        ))}
      </View>

      <View style={styles.counterRow}>
        <Text style={styles.counterLabel}>Мест выбрано</Text>
        <View style={styles.counterDots}>
          {Array.from({ length: MAX_SEATS }).map((_, i) => (
            <View
              key={i}
              style={[styles.counterDot, i < count && styles.counterDotActive]}
            />
          ))}
        </View>
        <Text style={styles.counterNum}>
          {count}/{MAX_SEATS}
        </Text>
      </View>

      {count > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipScroll}
          contentContainerStyle={styles.chipRow}
        >
          {selectedSeats.map((seat) => (
            <View
              key={seat.id}
              style={[
                styles.chip,
                { backgroundColor: SEAT_TYPE_COLORS[seat.type] },
              ]}
            >
              <Text style={styles.chipText}>
                №{seat.number} · {SEAT_TYPE_LABELS[seat.type].split(" ")[0]}
              </Text>
              <Text style={styles.chipPrice}>
                ${carriage.priceByType[seat.type]}
              </Text>
            </View>
          ))}
        </ScrollView>
      )}

      {count > 0 && (
        <View style={styles.footer}>
          <View>
            <Text style={styles.totalLabel}>Итого</Text>
            <Text style={styles.totalPrice}>${totalPrice}</Text>
          </View>
          <View style={styles.footerBtns}>
            <TouchableOpacity style={styles.clearBtn} onPress={clearSelection}>
              <Text style={styles.clearTxt}>Очистить</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bookBtn}>
              <Text style={styles.bookTxt}>Купить билеты</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e8eaf6",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 28 : 16,
    gap: 10,
  },
  legendRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 3,
  },
  legendText: {
    fontSize: 10,
    color: "#78909c",
  },
  legendPrice: {
    fontSize: 10,
    fontWeight: "700",
    color: "#3949ab",
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  counterLabel: {
    fontSize: 12,
    color: "#78909c",
    flex: 1,
  },
  counterDots: {
    flexDirection: "row",
    gap: 5,
  },
  counterDot: {
    width: 14,
    height: 14,
    borderRadius: 4,
    backgroundColor: "#e8eaf6",
    borderWidth: 1.5,
    borderColor: "#c5cae9",
  },
  counterDotActive: {
    backgroundColor: "#3949ab",
    borderColor: "#3949ab",
  },
  counterNum: {
    fontSize: 13,
    fontWeight: "700",
    color: "#3949ab",
    minWidth: 36,
    textAlign: "right",
  },
  chipScroll: {
    flexGrow: 0,
  },
  chipRow: {
    gap: 8,
    paddingRight: 4,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },
  chipPrice: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  totalLabel: {
    fontSize: 11,
    color: "#90a4ae",
    fontWeight: "500",
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a237e",
    letterSpacing: -0.5,
  },
  footerBtns: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  clearBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
  },
  clearTxt: {
    fontSize: 13,
    color: "#78909c",
    fontWeight: "600",
  },
  bookBtn: {
    backgroundColor: "#3949ab",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  bookTxt: {
    fontSize: 13,
    color: "#fff",
    fontWeight: "700",
  },
});
