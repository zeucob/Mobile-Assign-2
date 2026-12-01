import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '../theme';

type Props = {
  title: string;
  subtitle: string;
};

/** Big bold title with a small grey line under it. */
export default function ScreenHeader({ title, subtitle }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.title,
    lineHeight: 41,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.64,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontSize: fontSize.caption,
    fontWeight: '500',
    color: colors.textMuted,
    letterSpacing: -0.12,
  },
});
