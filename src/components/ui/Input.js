import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, font, spacing, radius } from '../../styles/theme';

export default function Input({
    label,
    icon: Icon,
    error,
    style,
    inputStyle,
    ...props
}) {
    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[
                styles.inputContainer,
                error && styles.inputError
            ]}>
                {Icon && <Icon size={20} color={colors.textMuted} style={styles.icon} />}
                <TextInput
                    style={[styles.input, inputStyle]}
                    placeholderTextColor={colors.textMuted}
                    {...props}
                />
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    label: {
        color: colors.textPrimary,
        fontSize: font.size.sm,
        fontWeight: font.weight.medium,
        marginBottom: spacing.sm,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        height: 48,
        paddingHorizontal: spacing.md,
    },
    inputError: {
        borderColor: colors.danger,
    },
    icon: {
        marginRight: spacing.sm,
    },
    input: {
        flex: 1,
        color: colors.textPrimary,
        fontSize: font.size.md,
    },
    errorText: {
        color: colors.danger,
        fontSize: font.size.sm,
        marginTop: spacing.xs,
    },
});
