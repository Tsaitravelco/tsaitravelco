import React, { useMemo, useState } from 'react';
import {
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { fonts } from '@/constants/fonts';
import {
  packageCategories,
  packages,
  type PackageCategory,
  type TravelPackage,
} from '@/constants/content';
import {
  Eyebrow,
  FilterChip,
  ScreenTitle,
  useScrollBottomInset,
  useTopInset,
} from '@/components/Brand';
import { submitContactInquiry } from '@/lib/contact';

export default function PackagesScreen() {
  const colors = useColors();
  const topInset = useTopInset();
  const bottomInset = useScrollBottomInset();
  const [category, setCategory] = useState<PackageCategory>('All');
  const [inquiry, setInquiry] = useState<TravelPackage | null>(null);

  const visiblePackages = useMemo(
    () => (category === 'All' ? packages : packages.filter((item) => item.category === category)),
    [category],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{ paddingTop: topInset + 18, paddingBottom: bottomInset }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Eyebrow text="A package for every kind of journey" />
          <ScreenTitle title={'Go somewhere\n'} accentWord="worth remembering." />
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>
            Choose the kind of journey you're planning, then let us shape the details around your
            people, pace, and priorities.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 18 }}
          contentContainerStyle={styles.chipRow}
        >
          {packageCategories.map((item) => (
            <FilterChip
              key={item}
              testID={`package-filter-${item}`}
              label={item}
              active={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </ScrollView>

        <View style={styles.cards}>
          {visiblePackages.map((item, index) => (
            <View
              key={item.title}
              style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <ImageBackground source={item.image} style={styles.cardImage}>
                <View style={[StyleSheet.absoluteFill, styles.cardShade]} />
                <View style={[styles.categoryBadge, { backgroundColor: colors.background }]}>
                  <Text style={[styles.categoryBadgeText, { color: colors.foreground }]}>
                    {item.category.toUpperCase()}
                  </Text>
                </View>
                <View style={[styles.numberBadge, { backgroundColor: colors.primary }]}>
                  <Text style={[styles.categoryBadgeText, { color: colors.primaryForeground }]}>
                    0{index + 1}
                  </Text>
                </View>
                <View style={styles.cardImageText}>
                  <Text style={[styles.cardEyebrow, { color: colors.navyMuted }]}>
                    {item.eyebrow.toUpperCase()}
                  </Text>
                  <Text style={[styles.cardTitle, { color: colors.navyForeground }]}>
                    {item.title}
                  </Text>
                </View>
              </ImageBackground>
              <View style={styles.cardBody}>
                <View style={styles.serviceRow}>
                  <Feather name="compass" size={14} color={colors.primary} />
                  <Text style={[styles.serviceText, { color: colors.primary }]}>
                    {item.service.toUpperCase()}
                  </Text>
                </View>
                <Text style={[styles.cardDescription, { color: colors.mutedForeground }]}>
                  {item.description}
                </Text>
                <View style={[styles.cardFooter, { borderColor: colors.border }]}>
                  <View style={styles.serviceRow}>
                    <Feather name="check" size={14} color={colors.primary} />
                    <Text style={[styles.footerLabel, { color: colors.mutedForeground }]}>
                      CUSTOM ITINERARY
                    </Text>
                  </View>
                  <Pressable
                    testID={`ask-about-${item.title}`}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setInquiry(item);
                    }}
                    style={({ pressed }) => [
                      styles.askBtn,
                      { backgroundColor: colors.navy, opacity: pressed ? 0.85 : 1 },
                    ]}
                  >
                    <Text style={[styles.askBtnText, { color: colors.navyForeground }]}>
                      ASK ABOUT THIS
                    </Text>
                    <Feather name="arrow-right" size={13} color={colors.navyForeground} />
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View
          style={[styles.note, { backgroundColor: colors.secondary, borderLeftColor: colors.primary }]}
        >
          <Text style={[styles.noteTitle, { color: colors.foreground }]}>
            Every package is a conversation starter.
          </Text>
          <Text style={[styles.noteBody, { color: colors.mutedForeground }]}>
            Change the pace, add a few days, swap the style of stay — our planners shape every
            itinerary around you.
          </Text>
        </View>
      </ScrollView>

      <PackageInquirySheet package_={inquiry} onClose={() => setInquiry(null)} />
    </View>
  );
}

function PackageInquirySheet({
  package_,
  onClose,
}: {
  package_: TravelPackage | null;
  onClose: () => void;
}) {
  const colors = useColors();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const reset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSent(false);
    setSending(false);
    setError('');
  };

  async function send() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setSending(true);
    setError('');
    try {
      await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        packageName: package_?.title,
        source: 'Mobile app — Packages',
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSent(true);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Something went wrong. Please try again shortly.',
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <Modal
      visible={package_ !== null}
      transparent
      animationType="slide"
      onRequestClose={() => {
        onClose();
        reset();
      }}
    >
      <View style={[styles.modalBackdrop, { backgroundColor: colors.overlay }]}>
        <View style={[styles.modalCard, { backgroundColor: colors.background }]}>
          <KeyboardAwareScrollViewCompat
            bottomOffset={24}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.modalEyebrow, { color: colors.primary }]}>
                  A GOOD FIRST STEP
                </Text>
                <Text style={[styles.modalTitle, { color: colors.foreground }]}>
                  Let's shape {package_?.title}.
                </Text>
              </View>
              <Pressable
                testID="close-package-inquiry"
                onPress={() => {
                  onClose();
                  reset();
                }}
                style={({ pressed }) => [styles.closeBtn, { opacity: pressed ? 0.6 : 1 }]}
              >
                <Feather name="x" size={20} color={colors.mutedForeground} />
              </Pressable>
            </View>

            {sent ? (
              <View style={[styles.successBox, { backgroundColor: colors.successSurface }]}>
                <Feather name="check-circle" size={22} color={colors.success} />
                <Text style={[styles.successText, { color: colors.foreground }]}>
                  Thank you — a travel editor will be in touch within one business day.
                </Text>
              </View>
            ) : (
              <View style={{ marginTop: 18, gap: 14 }}>
                <TextInput
                  testID="package-inquiry-name"
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor={colors.mutedForeground}
                  style={[styles.input, { borderColor: colors.input, color: colors.foreground }]}
                />
                <TextInput
                  testID="package-inquiry-email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email address"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={[styles.input, { borderColor: colors.input, color: colors.foreground }]}
                />
                <TextInput
                  testID="package-inquiry-message"
                  value={message}
                  onChangeText={setMessage}
                  placeholder="What would make this trip feel like yours?"
                  placeholderTextColor={colors.mutedForeground}
                  multiline
                  numberOfLines={3}
                  style={[
                    styles.input,
                    styles.textarea,
                    { borderColor: colors.input, color: colors.foreground },
                  ]}
                />
                {error ? (
                  <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
                ) : null}
                <Pressable
                  testID="package-inquiry-submit"
                  onPress={send}
                  disabled={sending}
                  style={({ pressed }) => [
                    styles.submitBtn,
                    {
                      backgroundColor: colors.primary,
                      opacity: sending ? 0.6 : pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <Text style={[styles.askBtnText, { color: colors.primaryForeground }]}>
                    {sending ? 'SENDING...' : 'ASK A TRAVEL EDITOR'}
                  </Text>
                  <Feather name="message-circle" size={14} color={colors.primaryForeground} />
                </Pressable>
              </View>
            )}
          </KeyboardAwareScrollViewCompat>
        </View>
      </View>
    </Modal>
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
  cards: {
    paddingHorizontal: 22,
    marginTop: 20,
    gap: 20,
  },
  card: {
    borderWidth: 1,
    borderRadius: 2,
    overflow: 'hidden',
  },
  cardImage: {
    height: 210,
    justifyContent: 'flex-end',
  },
  cardShade: {
    backgroundColor: 'rgba(9, 37, 68, 0.32)',
  },
  categoryBadge: {
    position: 'absolute',
    left: 14,
    top: 14,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  numberBadge: {
    position: 'absolute',
    right: 14,
    top: 14,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  categoryBadgeText: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.4,
  },
  cardImageText: {
    padding: 14,
  },
  cardEyebrow: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.5,
  },
  cardTitle: {
    marginTop: 4,
    fontFamily: fonts.serif,
    fontSize: 24,
  },
  cardBody: {
    padding: 16,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  serviceText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  cardDescription: {
    marginTop: 12,
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 20,
  },
  cardFooter: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  footerLabel: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  askBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: 999,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  askBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.2,
  },
  note: {
    marginHorizontal: 22,
    marginTop: 24,
    padding: 18,
    borderLeftWidth: 2,
  },
  noteTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
  },
  noteBody: {
    marginTop: 6,
    fontFamily: fonts.sans,
    fontSize: 12,
    lineHeight: 18,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '86%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  modalEyebrow: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 2,
  },
  modalTitle: {
    marginTop: 8,
    fontFamily: fonts.serif,
    fontSize: 26,
    lineHeight: 31,
  },
  closeBtn: {
    padding: 6,
  },
  successBox: {
    marginTop: 20,
    borderRadius: 4,
    padding: 18,
    gap: 10,
  },
  successText: {
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 21,
  },
  input: {
    borderBottomWidth: 1,
    paddingVertical: 12,
    fontFamily: fonts.sans,
    fontSize: 14,
  },
  textarea: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: 13,
  },
  submitBtn: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
    paddingVertical: 14,
  },
});
