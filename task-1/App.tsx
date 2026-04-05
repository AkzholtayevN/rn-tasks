import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Platform,
  SafeAreaView,
} from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { OfferCard } from "./src/components/OfferCard";
import { FilterModal } from "./src/components/FilterModal";
import { SearchBar } from "./src/components/SearchBar";
import { useOffers } from "./src/hooks/useOffers";
import { useFilterStore } from "./src/store/filterStore";

const queryClient = new QueryClient();

function SearchScreen() {
  const [filterVisible, setFilterVisible] = useState(false);
  const {
    offers,
    isLoading,
    isError,
    availableAirlines,
    totalCount,
    filteredCount,
  } = useOffers();
  const { hasActiveFilters } = useFilterStore();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3949ab" />
        <Text style={styles.loadingText}>Ищем лучшие рейсы...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorEmoji}>✈️💥</Text>
        <Text style={styles.errorText}>Не удалось загрузить рейсы</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <SearchBar
        onFilterPress={() => setFilterVisible(true)}
        hasActiveFilters={hasActiveFilters()}
        filteredCount={filteredCount}
        totalCount={totalCount}
      />

      <View style={styles.statsBar}>
        <Text style={styles.statsText}>
          {offers.length === 0
            ? "Ничего не найдено"
            : `${offers.length} ${pluralOffers(offers.length)} · ALA → AMS`}
        </Text>
        {hasActiveFilters() && offers.length > 0 && (
          <Text style={styles.statsFiltered}>Применены фильтры</Text>
        )}
      </View>

      {offers.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyTitle}>Ничего не найдено</Text>
          <Text style={styles.emptySubtitle}>
            Попробуйте изменить фильтры или поисковый запрос
          </Text>
        </View>
      ) : (
        <FlatList
          data={offers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <OfferCard offer={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FilterModal
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        availableAirlines={availableAirlines}
        totalCount={totalCount}
        filteredCount={filteredCount}
      />
    </View>
  );
}

function pluralOffers(n: number): string {
  if (n % 10 === 1 && n % 100 !== 11) return "предложение";
  if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100))
    return "предложения";
  return "предложений";
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerRoute}>ALA → AMS</Text>
            <Text style={styles.headerDate}>15 авг · 1 пассажир · Эконом</Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>✈</Text>
          </View>
        </View>

        <SearchScreen />
      </SafeAreaView>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#1a237e",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 16 : 0,
    paddingBottom: 16,
  },
  headerRoute: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  headerDate: {
    fontSize: 13,
    color: "#9fa8da",
    marginTop: 2,
  },
  headerBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerBadgeText: {
    fontSize: 22,
  },
  screen: {
    flex: 1,
    backgroundColor: "#f7f8fc",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  statsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  statsText: {
    fontSize: 13,
    color: "#78909c",
    fontWeight: "500",
  },
  statsFiltered: {
    fontSize: 12,
    color: "#3949ab",
    fontWeight: "600",
  },
  list: {
    paddingTop: 4,
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    backgroundColor: "#f7f8fc",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
    color: "#78909c",
    marginTop: 8,
  },
  errorEmoji: {
    fontSize: 48,
  },
  errorText: {
    fontSize: 16,
    color: "#78909c",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#37474f",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#90a4ae",
    textAlign: "center",
    lineHeight: 20,
  },
});
