import React from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { fonts } from '@/constants/fonts';
import { brand, images, regions } from '@/constants/content';
import { Eyebrow, useScrollBottomInset, useTopInset } from '@/components/Brand';

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const topInset = useTopInset();
  const bottomInset = useScrollBottomInset();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: bottomInset }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <ImageBackground source={images.hero} style={[styles.hero, { paddingTop: topInset + 16 }]}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} />
        <View style={styles.heroContent}>
          <Image source={images.logo} style={styles.logo} resizeMode="contain" />
          <Eyebrow text="Travel with confidence" light />
          <Text style={[styles.heroTitle, { color: colors.navyForeground }]}>
            Explore the World{'\n'}
            <Text style={{ color: colors.accent }}>Your Way</Text>
          </Text>
          <Text style={[styles.heroSub, { color: colors.navyMuted }]}>
            Curated travel experiences, thoughtful planning, and simple booking — everything you
            need to plan your next journey with confidence.
          </Text>
          <View style={styles.heroActions}>
            <Pressable
              testID="hero-start-planning"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push('/(tabs)/contact');
              }}
              style={({ pressed }) => [
                styles.primaryBtn,
                { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.primaryBtnText, { color: colors.primaryForeground }]}>
                START PLANNING
              </Text>
              <Feather name="arrow-right" size={15} color={colors.primaryForeground} />
            </Pressable>
            <Pressable
              testID="hero-see-packages"
              onPress={() => router.push('/(tabs)/packages')}
              style={({ pressed }) => [
                styles.ghostBtn,
                { borderColor: colors.navyForeground, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.primaryBtnText, { color: colors.navyForeground }]}>
                SEE PACKAGES
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>

      {/* Metrics */}
      <View
        style={[
          styles.metricsRow,
          { borderColor: colors.border, backgroundColor: colors.background },
        ]}
      >
        {brand.metrics.map((metric) => (
          <View key={metric.label} style={styles.metric}>
            <Text style={[styles.metricValue, { color: colors.foreground }]}>{metric.value}</Text>
            <Text style={[styles.metricLabel, { color: colors.mutedForeground }]}>
              {metric.label.toUpperCase()}
            </Text>
          </View>
        ))}
      </View>

      {/* The Tsai difference */}
      <View style={styles.section}>
        <Eyebrow text="The Tsai difference" />
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          A little less logistics.{'\n'}A lot more living.
        </Text>
        <Text style={[styles.body, { color: colors.mutedForeground }]}>
          We are your calm in the details: a trusted editor, a responsive human, and a partner who
          has already thought about the connections, the pacing, and the small moments that make a
          journey yours.
        </Text>
      </View>

      {/* Regions */}
      <View style={[styles.section, { paddingTop: 8 }]}>
        <Eyebrow text="Where to next" />
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Four corners, one standard.
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.regionRow}
          style={{ marginTop: 18, marginHorizontal: -22 }}
          contentInset={{ left: 0, right: 0 }}
        >
          {regions.map((region) => (
            <Pressable
              key={region.name}
              testID={`region-${region.name}`}
              onPress={() => router.push('/(tabs)/gallery')}
              style={({ pressed }) => [styles.regionCard, { opacity: pressed ? 0.88 : 1 }]}
            >
              <ImageBackground
                source={region.image}
                style={styles.regionImage}
                imageStyle={{ borderRadius: 2 }}
              >
                <View style={[StyleSheet.absoluteFill, styles.regionShade]} />
                <View style={styles.regionText}>
                  <Text style={[styles.regionKicker, { color: colors.accent }]}>
                    {region.kicker.toUpperCase()}
                  </Text>
                  <Text style={[styles.regionName, { color: colors.navyForeground }]}>
                    {region.name}
                  </Text>
                  <Text style={[styles.regionBody, { color: colors.navyMuted }]} numberOfLines={3}>
                    {region.text}
                  </Text>
                </View>
              </ImageBackground>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Promise card */}
      <View style={[styles.promiseCard, { backgroundColor: colors.navy }]}>
        <Text style={[styles.promiseEyebrow, { color: colors.accent }]}>OUR PROMISE</Text>
        <Text style={[styles.promiseText, { color: colors.navyForeground }]}>{brand.promise}</Text>
        <Pressable
          testID="promise-contact"
          onPress={() => router.push('/(tabs)/contact')}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: colors.primary, marginTop: 22, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.primaryBtnText, { color: colors.primaryForeground }]}>
            TELL US YOUR IDEA
          </Text>
          <Feather name="arrow-right" size={15} color={colors.primaryForeground} />
        </Pressable>
      </View>

      <Text style={[styles.footerNote, { color: colors.mutedForeground }]}>
        {brand.tagline} · Travel with confidence.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: 520,
    justifyContent: 'flex-end',
  },
  heroContent: {
    padding: 22,
    paddingBottom: 34,
  },
  logo: {
    width: 132,
    height: 44,
    marginBottom: 18,
  },
  heroTitle: {
    fontFamily: fonts.serif,
    fontSize: 42,
    lineHeight: 46,
    letterSpacing: -1,
  },
  heroSub: {
    marginTop: 14,
    fontFamily: fonts.sans,
    fontSize: 15,
    lineHeight: 23,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    flexWrap: 'wrap',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 13,
    alignSelf: 'flex-start',
  },
  ghostBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 13,
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.6,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  metric: {
    alignItems: 'flex-start',
  },
  metricValue: {
    fontFamily: fonts.serif,
    fontSize: 26,
  },
  metricLabel: {
    marginTop: 4,
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  section: {
    paddingHorizontal: 22,
    paddingTop: 30,
  },
  sectionTitle: {
    fontFamily: fonts.serif,
    fontSize: 28,
    lineHeight: 33,
    letterSpacing: -0.5,
  },
  body: {
    marginTop: 12,
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 22,
  },
  regionRow: {
    paddingHorizontal: 22,
    gap: 14,
  },
  regionCard: {
    width: 250,
  },
  regionImage: {
    height: 320,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: 2,
  },
  regionShade: {
    backgroundColor: 'rgba(9, 37, 68, 0.38)',
  },
  regionText: {
    padding: 16,
  },
  regionKicker: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.6,
  },
  regionName: {
    marginTop: 6,
    fontFamily: fonts.serif,
    fontSize: 26,
  },
  regionBody: {
    marginTop: 8,
    fontFamily: fonts.sans,
    fontSize: 12,
    lineHeight: 18,
  },
  promiseCard: {
    marginHorizontal: 22,
    marginTop: 34,
    padding: 24,
    borderRadius: 2,
  },
  promiseEyebrow: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 2,
  },
  promiseText: {
    marginTop: 14,
    fontFamily: fonts.serif,
    fontSize: 22,
    lineHeight: 29,
  },
  footerNote: {
    marginTop: 28,
    marginBottom: 6,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 12,
  },
});
