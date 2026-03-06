import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import { colors, font, spacing, radius } from '../../styles/theme';

export default function StatCard({ title, value, icon: Icon, trend }) {
    const isTrendPositive = trend && trend.startsWith('+');

    return (
        <Card style={styles.card}>
            <View style={styles.headerRow}>
                <View>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.value}>{value}</Text>
                </View>
                <View style={styles.iconContainer}>
                    <Icon size={20} color={colors.indigo} />
                </View>
            </View>
            {trend && (
                <View style={styles.trendRow}>
                    <Text
                        style={[
                            styles.trendText,
                            { color: isTrendPositive ? colors.emerald : colors.rose }
                        ]}
                    >
                        {trend}
                    </Text>
                    <Text style={styles.trendSubText}> vs last month</Text>
                </View>
            )}
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: spacing.md,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        color: colors.textSecondary,
        fontSize: font.size.sm,
        fontWeight: font.weight.medium,
        marginBottom: spacing.xs,
    },
    value: {
        color: colors.textPrimary,
        fontSize: font.size.xl,
        fontWeight: font.weight.bold,
    },
    iconContainer: {
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        padding: spacing.sm,
        borderRadius: radius.md,
    },
    trendRow: {
        flexDirection: 'row',
        marginTop: spacing.md,
        alignItems: 'center',
    },
    trendText: {
        fontSize: font.size.xs,
        fontWeight: font.weight.medium,
    },
    trendSubText: {
        color: colors.textMuted,
        fontSize: font.size.xs,
    },
});
