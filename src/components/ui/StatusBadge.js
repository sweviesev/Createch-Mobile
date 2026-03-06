import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, font, spacing, radius } from '../../styles/theme';

export default function StatusBadge({ status, type = 'status' }) {
    let bg = colors.surfaceHover;
    let text = colors.textSecondary;
    let dot = colors.textMuted;

    const normalizedStatus = status?.toLowerCase() || '';

    if (type === 'role') {
        if (normalizedStatus === 'creator') {
            bg = 'rgba(99, 102, 241, 0.15)'; // indigo/15
            text = colors.indigo;
            dot = colors.indigo;
        } else if (normalizedStatus === 'client') {
            bg = 'rgba(16, 185, 129, 0.15)'; // emerald/15
            text = colors.emerald;
            dot = colors.emerald;
        } else if (normalizedStatus === 'admin') {
            bg = 'rgba(245, 158, 11, 0.15)'; // amber/15
            text = colors.amber;
            dot = colors.amber;
        }
    } else {
        // Orders / Generic Status
        if (['completed', 'active', 'delivered'].includes(normalizedStatus)) {
            bg = 'rgba(16, 185, 129, 0.15)';
            text = colors.emerald;
            dot = colors.emerald;
        } else if (['pending', 'in progress', 'review'].includes(normalizedStatus)) {
            bg = 'rgba(245, 158, 11, 0.15)';
            text = colors.amber;
            dot = colors.amber;
        } else if (['cancelled', 'disputed'].includes(normalizedStatus)) {
            bg = 'rgba(225, 29, 72, 0.15)';
            text = colors.rose;
            dot = colors.rose;
        }
    }

    return (
        <View style={[styles.badge, { backgroundColor: bg }]}>
            <View style={[styles.dot, { backgroundColor: dot }]} />
            <Text style={[styles.text, { color: text }]}>
                {status?.charAt(0).toUpperCase() + status?.slice(1)}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radius.full,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: spacing.sm,
    },
    text: {
        fontSize: font.size.xs,
        fontWeight: font.weight.medium,
    },
});
