import React, { useState } from 'react';
import { icons } from '../assets/icons';
import { formatDate, formatDateInput, parseDate } from '../utils/validation';
import DatePickerModal from './DatePickerModal';
import InputField from './InputField';

type Props = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  testID?: string;
};

/**
 * Date of birth field: the reusable InputField with a calendar icon.
 * The date can be typed (auto formatted to DD/MM/YYYY) or picked from the calendar.
 */
export default function DateField({
  label,
  value,
  onChangeText,
  placeholder = 'DD/MM/YYYY',
  error,
  testID,
}: Props) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  return (
    <>
      <InputField
        label={label}
        value={value}
        onChangeText={text => onChangeText(formatDateInput(text))}
        placeholder={placeholder}
        keyboardType="number-pad"
        maxLength={10}
        rightIcon={icons.calendar}
        rightIconLabel="Open calendar"
        onRightIconPress={() => setIsPickerOpen(true)}
        error={error}
        testID={testID}
      />
      <DatePickerModal
        visible={isPickerOpen}
        value={parseDate(value)}
        onCancel={() => setIsPickerOpen(false)}
        onConfirm={date => {
          onChangeText(formatDate(date));
          setIsPickerOpen(false);
        }}
      />
    </>
  );
}
