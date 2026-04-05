// src/hooks/useOffers.ts
import { useQuery } from "@tanstack/react-query";
import { useMemo, useEffect, useState, useRef } from "react";
import { fetchOffers, Offer, Segment } from "../data/mockOffers";
import { useFilterStore, StopsFilter } from "../store/filterStore";

export function normalizeSegments(offers: Offer[]): Map<string, Segment> {
  const map = new Map<string, Segment>();
  for (const offer of offers) {
    for (const seg of offer.segments) {
      if (!map.has(seg.id)) map.set(seg.id, seg);
    }
  }
  return map;
}

function stopsKey(stops: number): StopsFilter {
  if (stops === 0) return 0;
  if (stops === 1) return 1;
  return 2;
}

export function useOffers() {
  const query = useQuery({
    queryKey: ["offers"],
    queryFn: fetchOffers,
    staleTime: 5 * 60 * 1000, // 5 min
  });

  const { selectedStops, selectedAirlines, baggageOnly, searchQuery } =
    useFilterStore();

  const debouncedSearch = useDebounce(searchQuery, 300);

  const segmentMap = useMemo(
    () => (query.data ? normalizeSegments(query.data) : new Map()),
    [query.data],
  );

  const availableAirlines = useMemo(() => {
    if (!query.data) return [];
    const set = new Set<string>();
    for (const offer of query.data) {
      for (const seg of offer.segments) {
        set.add(seg.airline);
      }
    }
    return Array.from(set).sort();
  }, [query.data]);

  const filteredOffers = useMemo(() => {
    if (!query.data) return [];

    return query.data.filter((offer) => {
      if (
        selectedStops.length > 0 &&
        !selectedStops.includes(stopsKey(offer.stops))
      ) {
        return false;
      }

      if (selectedAirlines.length > 0) {
        const offerAirlines = offer.segments.map((s) => s.airline);
        if (!offerAirlines.some((a) => selectedAirlines.includes(a))) {
          return false;
        }
      }

      if (baggageOnly && !offer.isBaggageIncluded) {
        return false;
      }

      if (debouncedSearch.trim()) {
        const q = debouncedSearch.toLowerCase();
        const matchesAirline = offer.segments.some((s) =>
          s.airline.toLowerCase().includes(q),
        );
        const matchesFlight = offer.segments.some((s) =>
          s.flightNumber.toLowerCase().includes(q),
        );
        const matchesRoute = offer.segments.some(
          (s) =>
            s.from.toLowerCase().includes(q) || s.to.toLowerCase().includes(q),
        );
        if (!matchesAirline && !matchesFlight && !matchesRoute) return false;
      }

      return true;
    });
  }, [
    query.data,
    selectedStops,
    selectedAirlines,
    baggageOnly,
    debouncedSearch,
  ]);

  return {
    offers: filteredOffers,
    allOffers: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    segmentMap,
    availableAirlines,
    totalCount: query.data?.length ?? 0,
    filteredCount: filteredOffers.length,
  };
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDebounced(value), delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [value, delay]);

  return debounced;
}
