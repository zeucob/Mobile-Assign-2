import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';

type Props = {
  icon: ImageSourcePropType;
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/** A pressable icon, used for the back arrow. */
export default function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  size = 24,
  style,
  testID,
}: Props) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}
    >
      <Image source={icon} style={{ width: size, height: size }} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
  },
  pressed: {
    opacity: 0.5,
  },
});
