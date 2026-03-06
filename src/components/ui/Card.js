import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, radius, spacing } from '../../styles/theme';

export default function Card({
    children,
    style,
    onPress,
    disabled = false,
}) {
    const CardComponent = onPress ? TouchableOpacity : View;

    return (
        <CardComponent
            onPress={onPress}
            disabled={disabled || !onPress}
            activeOpacity={0.7}
            style={[styles.card, style]}
        >
            {children}
        </CardComponent>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
});
