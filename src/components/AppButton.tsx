import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { colors, fontSize, radius, sizes } from '../theme';

type Variant = 'primary' | 'outline';

export type AppButtonProps = {
  title: string;
  onPress: () => void;
  /** "primary" = filled blue (Register / Log In), "outline" = white (social buttons). */
  variant?: Variant;
  icon?: ImageSourcePropType;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/** The single button component used for every button on both screens. */
export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  style,
  testID,
}: AppButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.outline,
        pressed && (isPrimary ? styles.primaryPressed : styles.outlinePressed),
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon ? <Image source={icon} style={styles.icon} /> : null}
      <Text
        style={[
          styles.title,
          isPrimary ? styles.primaryTitle : styles.outlineTitle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: sizes.buttonHeight,
    borderRadius: radius.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primary: {
    backgroundColor: colors.primary,
    backgroundImage: 'linear-gradient(180deg, #4D81E7 0%, #1D61E7 100%)',
    borderWidth: 1,
    borderColor: '#2F6BE4',
    boxShadow: '0px 4px 10px rgba(29, 97, 231, 0.24)',
  },
  primaryPressed: {
    opacity: 0.88,
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.outlineBorder,
    boxShadow: '0px -3px 6px rgba(244, 245, 250, 0.6)',
  },
  outlinePressed: {
    backgroundColor: colors.surface,
  },
  disabled: {
    opacity: 0.5,
  },
  icon: {
    width: 18,
    height: 18,
    marginRight: 10,
  },
  title: {
    fontSize: fontSize.body,
    letterSpacing: -0.14,
  },
  primaryTitle: {
    color: colors.white,
    fontWeight: '500',
  },
  outlineTitle: {
    color: colors.text,
    fontWeight: '600',
  },
});
