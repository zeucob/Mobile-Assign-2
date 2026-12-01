import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { icons } from '../assets/icons';
import { colors, fontSize } from '../theme';

type Props = {
  name?: string;
};

/** Logo mark + name shown at the top of the Login screen. */
export default function BrandLogo({ name = 'Logoipsum' }: Props) {
  return (
    <View
      style={styles.row}
      accessibilityRole="header"
      accessibilityLabel={name}
    >
      <Image source={icons.logo} style={styles.mark} />
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mark: {
    width: 24,
    height: 24,
    marginRight: 6,
  },
  name: {
    fontSize: fontSize.logo,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.4,
  },
});
