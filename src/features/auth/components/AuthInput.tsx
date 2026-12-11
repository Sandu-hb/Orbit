import { useState, type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';

type AuthInputProps<T extends FieldValues> = TextInputProps & {
  control: Control<T>;
  name: FieldPath<T>;
  icon: ComponentProps<typeof Ionicons>['name'];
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
            <Ionicons name={icon} size={22} color="#FFFFFF" />
            <TextInput
              {...inputProps}
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholderTextColor="#8E99C8"
              secureTextEntry={isPassword && !visible}
              accessibilityLabel={inputProps.placeholder}
            />
            {isPassword && (
              <Pressable
                onPress={() => setVisible((shown) => !shown)}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={`${visible ? 'Hide' : 'Show'} ${inputProps.placeholder}`}
              >
                <Ionicons
                  name={visible ? 'eye-outline' : 'eye-off-outline'}
                  size={22}
                  color="#FFFFFF"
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
    height: 46,
    paddingHorizontal: 22,
    marginBottom: 12,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#34429A',
    backgroundColor: '#091330',
  },

  input: {
    flex: 1,
    height: '100%',
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 0,
  },

  error: {
    color: '#FF8093',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 10,
  },
});
