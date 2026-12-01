import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle } from 'react-native';
import { colors, fontSize } from '../theme';

type Props = {
  title: string;
  onPress: () => void;
  style?: StyleProp<TextStyle>;
  testID?: string;
};

/** Blue pressable text, used for "Login", "Sign Up" and "Forgot Password ?". */
export default function TextLink({ title, onPress, style, testID }: Props) {
  return (
    <Text
      testID={testID}
      onPress={onPress}
      suppressHighlighting
      accessibilityRole="link"
      style={[styles.link, style]}
    >
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  link: {
    fontSize: fontSize.caption,
    fontWeight: '600',
    color: colors.link,
    letterSpacing: -0.12,
  },
});
