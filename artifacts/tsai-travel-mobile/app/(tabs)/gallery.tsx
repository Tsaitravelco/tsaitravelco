import React, { useMemo, useState } from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { fonts } from '@/constants/fonts';
import { galleryEntries, galleryFilters, type GalleryRegion } from '@/constants/content';
import {
  Eyebrow,
  FilterChip,
  ScreenTitle,
  useScrollBottomInset,
  useTopInset,
} from '@/components/Brand';

export default function GalleryScreen() {
  const colors = useColors();
  const router = useRouter();
  const topInset = useTopInset();
  const bottomInset = useScrollBottomInset();
  const [active, setActive] = useState<GalleryRegion>('All regions');

  const visible = useMemo(
    () =>
      active === 'All regions'
        ? galleryEntries
        : galleryEntries.filter((entry) => entry.region === active),
    [active],
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: topInset + 18, paddingBottom: bottomInset }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Eyebrow text="The journey journal" />
        <ScreenTitle title={'Places worth\n'} accentWord="taking your time." />
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          A small collection of places we return to in our minds — and the details that turn a
          destination into your trip.
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 18 }}
        contentContainerStyle={styles.chipRow}
      >
        {galleryFilters.map((filter) => (
          <FilterChip
            key={filter}
            testID={`gallery-filter-${filter}`}
            label={filter}
            active={active === filter}
            onPress={() => setActive(filter)}
          />
        ))}
      </ScrollView>

      <View style={styles.entries}>
        {visible.map((entry, index) => (
          <View key={entry.place}>
            <ImageBackground source={entry.image} style={styles.entryImage}>
              <View style={[StyleSheet.absoluteFill, styles.entryShade]} />
              <View style={[styles.regionBadge, { backgroundColor: colors.background }]}>
                <Feather name="map-pin" size={11} color={colors.primary} />
                <Text style={[styles.regionBadgeText, { color: colors.foreground }]}>
                  {entry.region.toUpperCase()}
                </Text>
              </View>
              <View style={styles.entryCaption}>
                <Text style={[styles.entryPlace, { color: colors.navyForeground }]}>
                  {entry.place}
                </Text>
                <Text style={[styles.entrySeason, { color: colors.navyMuted }]}>
                  {entry.season.toUpperCase()}
                </Text>
              </View>
            </ImageBackground>
            <View style={[styles.entryTextRow, { borderColor: colors.border }]}>
              <Text style={[styles.entryText, { color: colors.mutedForeground }]}>
                {entry.text}
              </Text>
              <Text style={[styles.entryNumber, { color: colors.primary }]}>0{index + 1}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={[styles.cta, { backgroundColor: colors.navy }]}>
        <Text style={[styles.ctaEyebrow, { color: colors.accent }]}>
          FROM INSPIRATION TO ITINERARY
        </Text>
        <Text style={[styles.ctaTitle, { color: colors.navyForeground }]}>
          Your next chapter is somewhere out there.
        </Text>
        <Text style={[styles.ctaBody, { color: colors.navyMuted }]}>
          Tell us what you want to feel, see, and remember. We'll come back with a considered
          route, clear next steps, and no guesswork.
        </Text>
        <Pressable
          testID="gallery-request-trip"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/(tabs)/contact');
          }}
          style={({ pressed }) => [
            styles.ctaBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.ctaBtnText, { color: colors.primaryForeground }]}>
            REQUEST A CURATED TRIP
          </Text>
          <Feather name="arrow-right" size={15} color={colors.primaryForeground} />
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 22,
  },
  sub: {
    marginTop: 12,
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 22,
  },
  chipRow: {
    paddingHorizontal: 22,
    gap: 8,
  },
  entries: {
    paddingHorizontal: 22,
    marginTop: 20,
    gap: 22,
  },
  entryImage: {
    height: 280,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: 2,
  },
  entryShade: {
    backgroundColor: 'rgba(9, 37, 68, 0.3)',
  },
  regionBadge: {
    position: 'absolute',
    left: 14,
    top: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  regionBadgeText: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  entryCaption: {
    padding: 16,
  },
  entryPlace: {
    fontFamily: fonts.serif,
    fontSize: 26,
  },
  entrySeason: {
    marginTop: 6,
    fontFamily: fonts.sans,
    fontSize: 10,
    letterSpacing: 1.4,
  },
  entryTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  entryText: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 20,
  },
  entryNumber: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.2,
  },
  cta: {
    marginHorizontal: 22,
    marginTop: 28,
    padding: 24,
    borderRadius: 2,
  },
  ctaEyebrow: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 2,
  },
  ctaTitle: {
    marginTop: 12,
    fontFamily: fonts.serif,
    fontSize: 26,
    lineHeight: 32,
  },
  ctaBody: {
    marginTop: 12,
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 21,
  },
  ctaBtn: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  ctaBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
});
