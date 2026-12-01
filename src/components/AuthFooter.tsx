import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize } from '../theme';
import TextLink from './TextLink';

type Props = {
  prompt: string;
  linkTitle: string;
  onPress: () => void;
  testID?: string;
};

/** "Already have an account? Login" / "Don't have an account? Sign Up". */
export default function AuthFooter({
  prompt,
  linkTitle,
  onPress,
  testID,
}: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.prompt}>{prompt} </Text>
      <TextLink title={linkTitle} onPress={onPress} testID={testID} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  prompt: {
    fontSize: fontSize.caption,
    fontWeight: '500',
    color: colors.textMuted,
    letterSpacing: -0.12,
  },
});
