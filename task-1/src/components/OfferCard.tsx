import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Offer, Segment } from "../data/mockOffers";

interface Props {
  offer: Offer;
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}ч ${m}м`;
}

function SegmentRow({ seg, isLast }: { seg: Segment; isLast: boolean }) {
  return (
    <View style={styles.segmentRow}>
      <View style={styles.timeBlock}>
        <Text style={styles.time}>{formatTime(seg.departure)}</Text>
        <Text style={styles.airport}>{seg.from}</Text>
      </View>

      <View style={styles.routeLine}>
        <View style={styles.dot} />
        <View style={styles.line} />
        <Text style={styles.duration}>{formatDuration(seg.duration)}</Text>
        <View style={styles.line} />
        <View style={styles.dot} />
      </View>

      <View style={styles.timeBlock}>
        <Text style={styles.time}>{formatTime(seg.arrival)}</Text>
        <Text style={styles.airport}>{seg.to}</Text>
      </View>

      <View style={styles.airlineBlock}>
        <Text style={styles.airlineLogo}>{seg.logo}</Text>
        <Text style={styles.flightNum}>{seg.flightNumber}</Text>
      </View>
    </View>
  );
}

export function OfferCard({ offer }: Props) {
  const stopsLabel =
    offer.stops === 0
      ? "Прямой"
      : offer.stops === 1
        ? "1 пересадка"
        : `${offer.stops} пересадки`;

  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.price}>
            {offer.price.toLocaleString()} {offer.currency}
          </Text>
          <Text style={styles.stopsLabel}>{stopsLabel}</Text>
        </View>

        <View style={styles.badges}>
          {offer.isBaggageIncluded && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                🧳 {offer.baggageWeight ? `${offer.baggageWeight}кг` : "Багаж"}
              </Text>
            </View>
          )}
          {offer.refundable && (
            <View style={[styles.badge, styles.badgeGreen]}>
              <Text style={styles.badgeText}>↩ Возврат</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.segments}>
        {offer.segments.map((seg, i) => (
          <SegmentRow
            key={seg.id}
            seg={seg}
            isLast={i === offer.segments.length - 1}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.airlineNames}>
          {[...new Set(offer.segments.map((s) => s.airline))].join(" · ")}
        </Text>
        <TouchableOpacity style={styles.selectBtn} activeOpacity={0.8}>
          <Text style={styles.selectBtnText}>Выбрать</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#1a237e",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a237e",
    letterSpacing: -0.5,
  },
  stopsLabel: {
    fontSize: 12,
    color: "#78909c",
    marginTop: 2,
    fontWeight: "500",
  },
  badges: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
    justifyContent: "flex-end",
    maxWidth: "55%",
  },
  badge: {
    backgroundColor: "#e8eaf6",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeGreen: {
    backgroundColor: "#e8f5e9",
  },
  badgeText: {
    fontSize: 11,
    color: "#3949ab",
    fontWeight: "600",
  },
  segments: {
    gap: 10,
    marginBottom: 14,
  },
  segmentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  timeBlock: {
    alignItems: "center",
    minWidth: 44,
  },
  time: {
    fontSize: 16,
    fontWeight: "700",
    color: "#212121",
  },
  airport: {
    fontSize: 11,
    color: "#78909c",
    fontWeight: "600",
    marginTop: 1,
  },
  routeLine: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#3949ab",
  },
  line: {
    flex: 1,
    height: 1.5,
    backgroundColor: "#c5cae9",
  },
  duration: {
    fontSize: 10,
    color: "#78909c",
    fontWeight: "500",
  },
  airlineBlock: {
    alignItems: "center",
    minWidth: 44,
  },
  airlineLogo: {
    fontSize: 16,
  },
  flightNum: {
    fontSize: 10,
    color: "#78909c",
    fontWeight: "500",
    marginTop: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 12,
  },
  airlineNames: {
    fontSize: 12,
    color: "#90a4ae",
    flex: 1,
  },
  selectBtn: {
    backgroundColor: "#3949ab",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  selectBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
});
