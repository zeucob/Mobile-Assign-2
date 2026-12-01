import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputInstance,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { icons } from '../assets/icons';
import { colors, fontSize, radius, sizes, spacing } from '../theme';

export type InputFieldProps = Omit<TextInputProps, 'style'> & {
  /** Text shown above the box, e.g. "Email". */
  label: string;
  /** When true the text is hidden and an eye button toggles it. */
  secureTextEntry?: boolean;
  /** Optional icon on the right, e.g. the calendar on the date field. */
  rightIcon?: ImageSourcePropType;
  onRightIconPress?: () => void;
  rightIconLabel?: string;
  /** Optional content on the left, e.g. the country picker on the phone field. */
  leftAccessory?: React.ReactNode;
  /** Validation message shown under the box. */
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  ref?: React.Ref<TextInputInstance>;
};

/**
 * The single input component used for every field on both screens.
 * Label, placeholder, secure text, keyboard type and icons all come from props.
 */
export default function InputField({
  label,
  secureTextEntry = false,
  rightIcon,
  onRightIconPress,
  rightIconLabel,
  leftAccessory,
  error,
  containerStyle,
  ref,
  testID,
  onFocus,
  onBlur,
  ...inputProps
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isTextHidden, setIsTextHidden] = useState(true);

  const icon = secureTextEntry
    ? isTextHidden
      ? icons.eyeOff
      : icons.eye
    : rightIcon;
  const iconLabel = secureTextEntry
    ? isTextHidden
      ? 'Show password'
      : 'Hide password'
    : rightIconLabel;
  const handleIconPress = secureTextEntry
    ? () => setIsTextHidden(hidden => !hidden)
    : onRightIconPress;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.box,
          isFocused && styles.boxFocused,
          !!error && styles.boxError,
        ]}
      >
        {leftAccessory}
        <TextInput
          ref={ref}
          testID={testID}
          accessibilityLabel={label}
          placeholderTextColor={colors.placeholder}
          selectionColor={colors.primary}
          cursorColor={colors.primary}
          secureTextEntry={secureTextEntry && isTextHidden}
          onFocus={event => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={styles.input}
          {...inputProps}
        />
        {icon ? (
          <Pressable
            testID={testID ? `${testID}-icon` : undefined}
            onPress={handleIconPress}
            disabled={!handleIconPress}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={iconLabel}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressed,
            ]}
          >
            <Image source={icon} style={styles.icon} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text
          style={styles.error}
          testID={testID ? `${testID}-error` : undefined}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSize.caption,
    fontWeight: '500',
    color: colors.textMuted,
    marginBottom: 2,
    letterSpacing: -0.24,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    height: sizes.inputHeight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    boxShadow: '0px 1px 2px rgba(228, 229, 231, 0.24)',
  },
  boxFocused: {
    borderColor: colors.primaryLight,
  },
  boxError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    paddingHorizontal: 0,
    fontSize: fontSize.body,
    fontWeight: '500',
    color: colors.text,
    letterSpacing: -0.14,
  },
  iconButton: {
    marginLeft: spacing.sm,
  },
  icon: {
    width: 16,
    height: 16,
  },
  pressed: {
    opacity: 0.6,
  },
  error: {
    marginTop: spacing.xs,
    fontSize: fontSize.caption,
    color: colors.error,
  },
});
