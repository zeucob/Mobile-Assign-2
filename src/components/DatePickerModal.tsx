import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '../theme';
import AppButton from './AppButton';
import SheetModal from './SheetModal';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const FIRST_YEAR = 1920;

type Props = {
  visible: boolean;
  /** Date to highlight when the picker opens. */
  value: Date | null;
  /** Days after this date cannot be picked. */
  maximumDate?: Date;
  onConfirm: (date: Date) => void;
  onCancel: () => void;
};

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

/** Calendar built with core components only (no date picker library). */
export default function DatePickerModal({
  visible,
  value,
  maximumDate = new Date(),
  onConfirm,
  onCancel,
}: Props) {
  const maxDay = startOfDay(maximumDate);
  const initial =
    value ?? new Date(maxDay.getFullYear() - 18, maxDay.getMonth(), 1);

  const [viewYear, setViewYear] = useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(initial.getMonth());
  const [selected, setSelected] = useState<Date | null>(value);
  const [mode, setMode] = useState<'days' | 'years'>('days');

  // Reset the view every time the sheet opens.
  const [wasVisible, setWasVisible] = useState(visible);
  if (visible !== wasVisible) {
    setWasVisible(visible);
    if (visible) {
      setViewYear(initial.getFullYear());
      setViewMonth(initial.getMonth());
      setSelected(value);
      setMode('days');
    }
  }

  const cells = useMemo(() => {
    const firstWeekDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const list: (number | null)[] = Array(firstWeekDay).fill(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      list.push(day);
    }
    while (list.length % 7 !== 0) {
      list.push(null);
    }
    return list;
  }, [viewYear, viewMonth]);

  const maxYear = maxDay.getFullYear();
  const years = useMemo(() => {
    const list: number[] = [];
    for (let year = maxYear; year >= FIRST_YEAR; year -= 1) {
      list.push(year);
    }
    return list;
  }, [maxYear]);

  const canGoNext =
    viewYear < maxDay.getFullYear() ||
    (viewYear === maxDay.getFullYear() && viewMonth < maxDay.getMonth());
  const canGoPrev = viewYear > FIRST_YEAR || viewMonth > 0;

  const changeMonth = (step: number) => {
    const next = new Date(viewYear, viewMonth + step, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const pickYear = (year: number) => {
    setViewYear(year);
    if (year === maxDay.getFullYear() && viewMonth > maxDay.getMonth()) {
      setViewMonth(maxDay.getMonth());
    }
    setMode('days');
  };

  const isSelected = (day: number) =>
    !!selected &&
    selected.getFullYear() === viewYear &&
    selected.getMonth() === viewMonth &&
    selected.getDate() === day;

  return (
    <SheetModal
      visible={visible}
      title="Birth of date"
      onClose={onCancel}
      testID="date-picker"
    >
      <View style={styles.header}>
        <Pressable
          onPress={() => changeMonth(-1)}
          disabled={!canGoPrev || mode === 'years'}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          style={styles.arrowButton}
        >
          <Text
            style={[
              styles.arrow,
              (!canGoPrev || mode === 'years') && styles.dim,
            ]}
          >
            ‹
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setMode(mode === 'days' ? 'years' : 'days')}
          accessibilityRole="button"
          accessibilityLabel="Choose year"
          testID="date-picker-title"
        >
          <Text style={styles.monthTitle}>
            {MONTHS[viewMonth]} {viewYear} ▾
          </Text>
        </Pressable>
        <Pressable
          onPress={() => changeMonth(1)}
          disabled={!canGoNext || mode === 'years'}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Next month"
          style={styles.arrowButton}
        >
          <Text
            style={[
              styles.arrow,
              (!canGoNext || mode === 'years') && styles.dim,
            ]}
          >
            ›
          </Text>
        </Pressable>
      </View>

      {mode === 'years' ? (
        <ScrollView
          style={styles.yearList}
          contentContainerStyle={styles.yearGrid}
        >
          {years.map(year => (
            <Pressable
              key={year}
              onPress={() => pickYear(year)}
              style={[
                styles.yearCell,
                year === viewYear && styles.selectedCell,
              ]}
              accessibilityRole="button"
              accessibilityLabel={String(year)}
            >
              <Text
                style={[
                  styles.yearText,
                  year === viewYear && styles.selectedText,
                ]}
              >
                {year}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <View>
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day, index) => (
              <Text key={`${day}-${index}`} style={styles.weekDay}>
                {day}
              </Text>
            ))}
          </View>
          <View style={styles.grid}>
            {cells.map((day, index) => {
              if (day === null) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }
              const date = new Date(viewYear, viewMonth, day);
              const disabled = date.getTime() > maxDay.getTime();
              const active = isSelected(day);
              return (
                <Pressable
                  key={`day-${day}`}
                  onPress={() => setSelected(date)}
                  disabled={disabled}
                  style={styles.dayCell}
                  accessibilityRole="button"
                  accessibilityLabel={`${day} ${MONTHS[viewMonth]} ${viewYear}`}
                  accessibilityState={{ disabled, selected: active }}
                >
                  <View
                    style={[styles.dayCircle, active && styles.selectedCell]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        disabled && styles.dim,
                        active && styles.selectedText,
                      ]}
                    >
                      {day}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      <View style={styles.actions}>
        <AppButton
          title="Cancel"
          variant="outline"
          onPress={onCancel}
          style={styles.action}
        />
        <View style={styles.actionGap} />
        <AppButton
          title="Select"
          onPress={() => selected && onConfirm(selected)}
          disabled={!selected}
          style={styles.action}
          testID="date-picker-confirm"
        />
      </View>
    </SheetModal>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  arrowButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    fontSize: 28,
    lineHeight: 30,
    color: colors.text,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  dim: {
    color: colors.border,
  },
  weekRow: {
    flexDirection: 'row',
  },
  weekDay: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    fontSize: fontSize.caption,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    fontSize: fontSize.body,
    fontWeight: '500',
    color: colors.text,
  },
  selectedCell: {
    backgroundColor: colors.primary,
  },
  selectedText: {
    color: colors.white,
    fontWeight: '700',
  },
  yearList: {
    maxHeight: 300,
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  yearCell: {
    width: '25%',
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearText: {
    fontSize: fontSize.body,
    fontWeight: '500',
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  action: {
    flex: 1,
  },
  actionGap: {
    width: spacing.md,
  },
});
