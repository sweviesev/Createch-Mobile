import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import Card from '../components/ui/Card';
import StatusBadge from '../components/ui/StatusBadge';
import { colors, font, spacing } from '../styles/theme';

export default function OrdersScreen() {
    const orders = [
        {
            id: "ORD-2026-001",
            client: "Sarah Mitchell",
            project: "E-commerce UI Design",
            amount: "$1,200.00",
            status: "in progress",
            date: "Oct 24, 2026"
        },
        {
            id: "ORD-2026-002",
            client: "TechFlow Inc",
            project: "Mobile App Development",
            amount: "$4,500.00",
            status: "pending",
            date: "Oct 22, 2026"
        },
        {
            id: "ORD-2026-003",
            client: "Marcus Rodriguez",
            project: "Brand Identity Design",
            amount: "$850.00",
            status: "completed",
            date: "Oct 20, 2026"
        },
        {
            id: "ORD-2026-004",
            client: "HealthTech Solutions",
            project: "Web Dashboard Audit",
            amount: "$2,100.00",
            status: "cancelled",
            date: "Oct 18, 2026"
        }
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.pageTitle}>Order Management</Text>

                {orders.map((order) => (
                    <Card key={order.id} style={styles.orderCard}>
                        <View style={styles.cardHeader}>
                            <View>
                                <Text style={styles.orderId}>{order.id}</Text>
                                <Text style={styles.projectName} numberOfLines={1}>{order.project}</Text>
                            </View>
                            <StatusBadge status={order.status} />
                        </View>

                        <View style={styles.cardDivider} />

                        <View style={styles.cardFooter}>
                            <View style={styles.infoCol}>
                                <Text style={styles.infoLabel}>Client</Text>
                                <Text style={styles.infoValue}>{order.client}</Text>
                            </View>
                            <View style={styles.infoCol}>
                                <Text style={styles.infoLabel}>Date</Text>
                                <Text style={styles.infoValue}>{order.date}</Text>
                            </View>
                            <View style={[styles.infoCol, { alignItems: 'flex-end' }]}>
                                <Text style={styles.infoLabel}>Amount</Text>
                                <Text style={styles.amount}>{order.amount}</Text>
                            </View>
                        </View>
                    </Card>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    pageTitle: {
        color: colors.textPrimary,
        fontSize: font.size.xl,
        fontWeight: font.weight.bold,
        marginBottom: spacing.lg,
        marginTop: spacing.sm,
    },
    orderCard: {
        marginBottom: spacing.md,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.md,
    },
    orderId: {
        color: colors.textSecondary,
        fontSize: font.size.xs,
        fontWeight: font.weight.medium,
        marginBottom: 4,
    },
    projectName: {
        color: colors.textPrimary,
        fontSize: font.size.md,
        fontWeight: font.weight.semibold,
        width: 200,
    },
    cardDivider: {
        height: 1,
        backgroundColor: colors.border,
        marginBottom: spacing.md,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoCol: {
        flex: 1,
    },
    infoLabel: {
        color: colors.textMuted,
        fontSize: font.size.xs,
        marginBottom: 4,
    },
    infoValue: {
        color: colors.textSecondary,
        fontSize: font.size.sm,
        fontWeight: font.weight.medium,
    },
    amount: {
        color: colors.textPrimary,
        fontSize: font.size.md,
        fontWeight: font.weight.bold,
    },
});
