import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import Feather from '@expo/vector-icons/Feather';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import { colors, fontSize, iconSize, touchTarget } from '../../../theme';
import type { IconName } from '../../../types/icons';

type AuthInputProps<T extends FieldValues> = TextInputProps & {
  control: Control<T>;
  name: FieldPath<T>;
  icon: IconName;
  placeholder: string;
  error?: string;
  /** Hides the text and shows the eye toggle. */
  isPassword?: boolean;
};

export default function AuthInput<T extends FieldValues>({
  control,
  name,
  icon,
  error,
  isPassword = false,
  ...inputProps
}: AuthInputProps<T>) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange, onBlur } }) => (
          <View style={styles.row}>
            <Feather name={icon} size={iconSize.medium - 2} color={colors.textPrimary} />
            <TextInput
              {...inputProps}
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholderTextColor={colors.placeholder}
              secureTextEntry={isPassword && !visible}
              accessibilityLabel={inputProps.placeholder}
            />
            {isPassword && (
              <Pressable
                onPress={() => setVisible((shown) => !shown)}
                // 20 dp icon + 14 on each side = 48 dp tap area.
                hitSlop={14}
                accessibilityRole="button"
                accessibilityLabel={`${visible ? 'Hide' : 'Show'} ${inputProps.placeholder}`}
              >
                <Feather
                  name={visible ? 'eye' : 'eye-off'}
                  size={iconSize.medium - 2}
                  color={colors.textPrimary}
                />
              </Pressable>
            )}
          </View>
        )}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    height: touchTarget,
    paddingHorizontal: 22,
    marginBottom: 12,
    borderRadius: touchTarget / 2,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.inputBackground,
  },

  input: {
    flex: 1,
    height: '100%',
    color: colors.textPrimary,
    fontSize: fontSize.body,
    paddingVertical: 0,
  },

  error: {
    color: colors.error,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 10,
  },
});
