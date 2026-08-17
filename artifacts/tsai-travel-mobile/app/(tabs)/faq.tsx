import React, { useMemo, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { fonts } from '@/constants/fonts';
import { brand, faqCategories, faqs } from '@/constants/content';
import {
  Eyebrow,
  FilterChip,
  ScreenTitle,
  useScrollBottomInset,
  useTopInset,
} from '@/components/Brand';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function FaqScreen() {
  const colors = useColors();
  const router = useRouter();
  const topInset = useTopInset();
  const bottomInset = useScrollBottomInset();
  const [open, setOpen] = useState(0);
  const [category, setCategory] = useState('All questions');
  const [query, setQuery] = useState('');

  const visibleFaqs = useMemo(
    () =>
      faqs.filter((item) => {
        const inCategory = category === 'All questions' || item.category === category;
        const inQuery =
          !query.trim() ||
          `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase());
        return inCategory && inQuery;
      }),
    [category, query],
  );

  function toggle(index: number) {
    if (Platform.OS !== 'web') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    Haptics.selectionAsync();
    setOpen(open === index ? -1 : index);
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: topInset + 18, paddingBottom: bottomInset }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Eyebrow text="Good to know" />
        <ScreenTitle title="Questions, considered." />
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          The practical details behind a smoother journey. Clear answers now, more confidence when
          it is time to go.
        </Text>
      </View>

      <View
        style={[styles.searchRow, { borderColor: colors.border }]}
      >
        <Feather name="search" size={16} color={colors.mutedForeground} />
        <TextInput
          testID="faq-search"
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setOpen(-1);
          }}
          placeholder="Search questions"
          placeholderTextColor={colors.mutedForeground}
          style={[styles.searchInput, { color: colors.foreground }]}
        />
        {query ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Feather name="x" size={16} color={colors.mutedForeground} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 16 }}
        contentContainerStyle={styles.chipRow}
      >
        {faqCategories.map((item) => (
          <FilterChip
            key={item}
            testID={`faq-filter-${item}`}
            label={item}
            active={category === item}
            onPress={() => {
              setCategory(item);
              setOpen(0);
            }}
          />
        ))}
      </ScrollView>

      <View style={styles.list}>
        {visibleFaqs.length ? (
          visibleFaqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <View key={item.question} style={[styles.faqItem, { borderColor: colors.border }]}>
                <Pressable
                  testID={`faq-question-${index}`}
                  onPress={() => toggle(index)}
                  style={({ pressed }) => [styles.faqButton, { opacity: pressed ? 0.7 : 1 }]}
                >
                  <Text style={[styles.faqNumber, { color: colors.primary }]}>0{index + 1}</Text>
                  <Text style={[styles.faqQuestion, { color: colors.foreground }]}>
                    {item.question}
                  </Text>
                  <Feather
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={colors.primary}
                  />
                </Pressable>
                {isOpen ? (
                  <Text style={[styles.faqAnswer, { color: colors.mutedForeground }]}>
                    {item.answer}
                  </Text>
                ) : null}
              </View>
            );
          })
        ) : (
          <View style={styles.empty}>
            <Feather name="help-circle" size={26} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              No questions match that search. Try a different phrase.
            </Text>
          </View>
        )}
      </View>

      <View style={[styles.promise, { backgroundColor: colors.navy }]}>
        <Text style={[styles.promiseEyebrow, { color: colors.accent }]}>OUR PROMISE</Text>
        <Text style={[styles.promiseText, { color: colors.navyForeground }]}>{brand.promise}</Text>
        <View style={[styles.promiseFooter, { borderColor: colors.navyMuted }]}>
          <Text style={[styles.promiseMetric, { color: colors.navyMuted }]}>
            125+ SUCCESSFUL TRIPS
          </Text>
          <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.promiseMetric, { color: colors.navyMuted }]}>
            99% HAPPY TRAVELERS
          </Text>
        </View>
      </View>

      <View style={[styles.cta, { backgroundColor: colors.primary }]}>
        <Text style={[styles.ctaEyebrow, { color: colors.primaryForeground }]}>
          STILL HAVE QUESTIONS?
        </Text>
        <Text style={[styles.ctaTitle, { color: colors.primaryForeground }]}>
          Let's talk it through.
        </Text>
        <Pressable
          testID="faq-send-note"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/(tabs)/contact');
          }}
          style={({ pressed }) => [
            styles.ctaBtn,
            { backgroundColor: colors.navy, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.ctaBtnText, { color: colors.navyForeground }]}>SEND US A NOTE</Text>
          <Feather name="arrow-right" size={14} color={colors.navyForeground} />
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
  searchRow: {
    marginHorizontal: 22,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 14,
    paddingVertical: 4,
  },
  chipRow: {
    paddingHorizontal: 22,
    gap: 8,
  },
  list: {
    paddingHorizontal: 22,
    marginTop: 10,
  },
  faqItem: {
    borderBottomWidth: 1,
    paddingVertical: 4,
  },
  faqButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  faqNumber: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
  },
  faqQuestion: {
    flex: 1,
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    lineHeight: 21,
  },
  faqAnswer: {
    paddingLeft: 30,
    paddingRight: 12,
    paddingBottom: 16,
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 21,
  },
  empty: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 40,
  },
  emptyText: {
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 13,
  },
  promise: {
    marginHorizontal: 22,
    marginTop: 26,
    padding: 22,
    borderRadius: 2,
  },
  promiseEyebrow: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 2,
  },
  promiseText: {
    marginTop: 12,
    fontFamily: fonts.serif,
    fontSize: 21,
    lineHeight: 28,
  },
  promiseFooter: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  promiseMetric: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  dot: {
    height: 4,
    width: 4,
    borderRadius: 2,
  },
  cta: {
    marginHorizontal: 22,
    marginTop: 16,
    padding: 22,
    borderRadius: 2,
  },
  ctaEyebrow: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 2,
    opacity: 0.75,
  },
  ctaTitle: {
    marginTop: 8,
    fontFamily: fonts.serif,
    fontSize: 24,
  },
  ctaBtn: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  ctaBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.4,
  },
});
