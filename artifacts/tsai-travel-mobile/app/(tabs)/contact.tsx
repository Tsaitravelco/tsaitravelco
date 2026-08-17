import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { fonts } from '@/constants/fonts';
import { brand } from '@/constants/content';
import {
  Eyebrow,
  FilterChip,
  ScreenTitle,
  useScrollBottomInset,
  useTopInset,
} from '@/components/Brand';
import { submitContactInquiry } from '@/lib/contact';

const destinations = ['Europe', 'Asia', 'Africa', 'Americas', 'Not sure yet'];

export default function ContactScreen() {
  const colors = useColors();
  const topInset = useTopInset();
  const bottomInset = useScrollBottomInset();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function send() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a few words about your trip.');
      return;
    }
    setSending(true);
    setError('');
    try {
      await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        destination: destination || undefined,
        source: 'Mobile app — Contact',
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

  function startAnother() {
    setName('');
    setEmail('');
    setDestination('');
    setMessage('');
    setSent(false);
    setError('');
  }

  return (
    <KeyboardAwareScrollViewCompat
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: topInset + 18, paddingBottom: bottomInset }}
      bottomOffset={24}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Eyebrow text="Start the conversation" />
        <ScreenTitle title={'Tell us where your mind\n'} accentWord="keeps wandering." />
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          No polished itinerary required. A place, a feeling, a date on the calendar — that's
          enough to begin.
        </Text>
      </View>

      {sent ? (
        <View style={[styles.successCard, { backgroundColor: colors.successSurface }]}>
          <Feather name="check-circle" size={28} color={colors.success} />
          <Text style={[styles.successTitle, { color: colors.foreground }]}>
            We'll be in touch.
          </Text>
          <Text style={[styles.successBody, { color: colors.mutedForeground }]}>
            Your first step is safely with us. Expect a thoughtful note within one business day.
          </Text>
          <Pressable
            testID="contact-send-another"
            onPress={startAnother}
            style={({ pressed }) => [styles.linkBtn, { opacity: pressed ? 0.7 : 1 }]}
          >
            <Text style={[styles.linkBtnText, { color: colors.primary }]}>SEND ANOTHER NOTE</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.form}>
          <View>
            <Text style={[styles.label, { color: colors.foreground }]}>Your name</Text>
            <TextInput
              testID="contact-name"
              value={name}
              onChangeText={setName}
              placeholder="How should we call you?"
              placeholderTextColor={colors.mutedForeground}
              style={[styles.input, { borderColor: colors.input, color: colors.foreground }]}
            />
          </View>
          <View>
            <Text style={[styles.label, { color: colors.foreground }]}>Email address</Text>
            <TextInput
              testID="contact-email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[styles.input, { borderColor: colors.input, color: colors.foreground }]}
            />
          </View>
          <View>
            <Text style={[styles.label, { color: colors.foreground }]}>
              Where are you thinking about?
            </Text>
            <View style={styles.destinationRow}>
              {destinations.map((item) => (
                <FilterChip
                  key={item}
                  testID={`contact-destination-${item}`}
                  label={item}
                  active={destination === item}
                  onPress={() => setDestination(destination === item ? '' : item)}
                />
              ))}
            </View>
          </View>
          <View>
            <Text style={[styles.label, { color: colors.foreground }]}>
              Where are you dreaming of?
            </Text>
            <TextInput
              testID="contact-message"
              value={message}
              onChangeText={setMessage}
              placeholder="Tell us a little about the journey..."
              placeholderTextColor={colors.mutedForeground}
              multiline
              numberOfLines={4}
              style={[
                styles.input,
                styles.textarea,
                { borderColor: colors.input, color: colors.foreground },
              ]}
            />
          </View>

          {error ? (
            <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
          ) : null}

          <Pressable
            testID="contact-submit"
            onPress={send}
            disabled={sending}
            style={({ pressed }) => [
              styles.submitBtn,
              { backgroundColor: colors.primary, opacity: sending ? 0.6 : pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.submitText, { color: colors.primaryForeground }]}>
              {sending ? 'SENDING...' : 'REQUEST A CUSTOM PACKAGE'}
            </Text>
            <Feather name="arrow-right" size={15} color={colors.primaryForeground} />
          </Pressable>
        </View>
      )}

      <View style={[styles.emailRow, { borderColor: colors.border }]}>
        <Feather name="mail" size={15} color={colors.primary} />
        <Text style={[styles.emailText, { color: colors.mutedForeground }]}>{brand.email}</Text>
      </View>
      <Text style={[styles.footerNote, { color: colors.mutedForeground }]}>
        Thoughtful response within 2 days · A real person on your side
      </Text>
    </KeyboardAwareScrollViewCompat>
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
  form: {
    paddingHorizontal: 22,
    marginTop: 24,
    gap: 20,
  },
  label: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    marginBottom: 6,
  },
  input: {
    borderBottomWidth: 1,
    paddingVertical: 11,
    fontFamily: fonts.sans,
    fontSize: 14,
  },
  textarea: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  destinationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: 13,
  },
  submitBtn: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: 999,
    paddingVertical: 15,
  },
  submitText: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  successCard: {
    marginHorizontal: 22,
    marginTop: 26,
    alignItems: 'center',
    borderRadius: 4,
    padding: 28,
    gap: 10,
  },
  successTitle: {
    fontFamily: fonts.serif,
    fontSize: 26,
  },
  successBody: {
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 20,
  },
  linkBtn: {
    marginTop: 10,
  },
  linkBtnText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  emailRow: {
    marginHorizontal: 22,
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    paddingTop: 18,
  },
  emailText: {
    fontFamily: fonts.sansMedium,
    fontSize: 13,
  },
  footerNote: {
    marginTop: 10,
    paddingHorizontal: 22,
    fontFamily: fonts.sans,
    fontSize: 11,
  },
});
