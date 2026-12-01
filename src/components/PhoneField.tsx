import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { icons } from '../assets/icons';
import { COUNTRIES } from '../constants/countries';
import { colors, fontSize, spacing } from '../theme';
import { Country } from '../types';
import { applyMask, maskDigitCount } from '../utils/validation';
import InputField from './InputField';
import SheetModal from './SheetModal';

type Props = {
  label: string;
  country: Country;
  onCountryChange: (country: Country) => void;
  /** Digits only; the field shows them formatted with the country mask. */
  digits: string;
  onDigitsChange: (digits: string) => void;
  error?: string;
  testID?: string;
};

/** Phone field: the reusable InputField with a country (flag) picker on the left. */
export default function PhoneField({
  label,
  country,
  onCountryChange,
  digits,
  onDigitsChange,
  error,
  testID,
}: Props) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const maxDigits = maskDigitCount(country.phoneMask);

  const countryButton = (
    <Pressable
      testID={testID ? `${testID}-country` : undefined}
      onPress={() => setIsPickerOpen(true)}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`Country ${country.name} ${country.dialCode}. Change country`}
      style={({ pressed }) => [styles.countryButton, pressed && styles.pressed]}
    >
      <Text style={styles.flag}>{country.flag}</Text>
      <Image source={icons.chevronDown} style={styles.chevron} />
    </Pressable>
  );

  return (
    <>
      <InputField
        label={label}
        value={applyMask(digits, country.phoneMask)}
        onChangeText={text =>
          onDigitsChange(text.replace(/\D/g, '').slice(0, maxDigits))
        }
        placeholder={applyMask(
          '4547260592'.padEnd(maxDigits, '0'),
          country.phoneMask,
        )}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        autoComplete="tel"
        leftAccessory={countryButton}
        error={error}
        testID={testID}
      />
      <SheetModal
        visible={isPickerOpen}
        title="Select country"
        onClose={() => setIsPickerOpen(false)}
      >
        <FlatList
          data={COUNTRIES}
          keyExtractor={item => item.code}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => {
            const active = item.code === country.code;
            return (
              <Pressable
                onPress={() => {
                  onCountryChange(item);
                  onDigitsChange(
                    digits.slice(0, maskDigitCount(item.phoneMask)),
                  );
                  setIsPickerOpen(false);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${item.name} ${item.dialCode}`}
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.row,
                  pressed && styles.rowPressed,
                ]}
              >
                <Text style={styles.rowFlag}>{item.flag}</Text>
                <Text style={[styles.rowName, active && styles.rowActive]}>
                  {item.name}
                </Text>
                <Text style={[styles.rowDial, active && styles.rowActive]}>
                  {item.dialCode}
                </Text>
              </Pressable>
            );
          }}
        />
      </SheetModal>
    </>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  countryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  pressed: {
    opacity: 0.6,
  },
  flag: {
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
  },
  chevron: {
    width: 12,
    height: 12,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: spacing.xs,
    borderRadius: 8,
  },
  rowPressed: {
    backgroundColor: colors.surface,
  },
  rowFlag: {
    fontSize: 22,
    marginRight: 12,
    color: colors.text,
  },
  rowName: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: '500',
    color: colors.text,
  },
  rowDial: {
    fontSize: fontSize.body,
    color: colors.textMuted,
  },
  rowActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
});
