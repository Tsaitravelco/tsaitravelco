import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { fonts } from '@/constants/fonts';

/** Web needs a fixed status-bar inset; native uses real safe-area insets. */
export function useTopInset(): number {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'web' ? 67 : insets.top;
}

/** Extra space at the bottom of scroll content so the tab bar never covers it. */
export function useScrollBottomInset(): number {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'web' ? 84 + 24 : 49 + insets.bottom + 24;
}

export function Eyebrow({ text, light = false }: { text: string; light?: boolean }) {
  const colors = useColors();
  return (
    <View style={styles.eyebrowRow}>
      <View style={[styles.eyebrowLine, { backgroundColor: light ? colors.accent : colors.primary }]} />
      <Text style={[styles.eyebrowText, { color: light ? colors.accent : colors.primary }]}>
        {text.toUpperCase()}
      </Text>
    </View>
  );
}

export function FilterChip({
  label,
  active,
  onPress,
  testID,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  testID?: string;
}) {
  const colors = useColors();
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          borderColor: active ? colors.navy : colors.border,
          backgroundColor: active ? colors.navy : 'transparent',
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.chipText,
          { color: active ? colors.navyForeground : colors.mutedForeground },
        ]}
      >
        {label.toUpperCase()}
      </Text>
    </Pressable>
  );
}

export function ScreenTitle({
  title,
  accentWord,
}: {
  title: string;
  accentWord?: string;
}) {
  const colors = useColors();
  return (
    <Text style={[styles.title, { color: colors.foreground }]}>
      {title}
      {accentWord ? <Text style={{ color: colors.primary }}>{accentWord}</Text> : null}
    </Text>
  );
}

const styles = StyleSheet.create({
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  eyebrowLine: {
    height: 1,
    width: 28,
  },
  eyebrowText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 2.4,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  chipText: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.3,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -1,
  },
});
