import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AlertOctagon, Scale, MessageSquare, CheckCircle } from 'lucide-react-native';

const mockDisputes = [
    { id: 'DSP-8842', client: 'TechFlow Solutions', creator: 'Alex Rivera', amount: '₱45,000', status: 'Requires Arbitration', date: 'Oct 24, 2026', issue: 'Client claims milestones were missed despite creator providing deliverable proof.' },
    { id: 'DSP-8843', client: 'Digital Studio V', creator: 'Sarah Chen', amount: '₱12,500', status: 'Pending Evidence', date: 'Oct 25, 2026', issue: 'Creator alleges client stopped responding after final files were transferred.' }
];

export default function DisputesScreen() {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <LinearGradient
                colors={['rgba(239, 68, 68, 0.15)', 'rgba(24, 24, 27, 0.6)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroGradient}
            >
                <View style={styles.heroHeader}>
                    <View style={styles.heroTitleRow}>
                        <Text style={styles.heroTitle}>Active Disputes</Text>
                        <AlertOctagon size={28} color="#ef4444" style={styles.heroIcon} />
                    </View>
                    <Text style={styles.heroSubtitle}>Arbitrate platform conflicts and review escrow claims.</Text>
                </View>

                <View style={styles.escrowCard}>
                    <Text style={styles.escrowLabel}>Escrow in Dispute</Text>
                    <Text style={styles.escrowValue}>₱57,500</Text>
                </View>
            </LinearGradient>

            <View style={styles.disputesGrid}>
                {mockDisputes.map((dispute) => (
                    <View key={dispute.id} style={styles.disputeCard}>
                        <View style={styles.disputeHeaderRow}>
                            <View>
                                <View style={styles.idRow}>
                                    <Text style={styles.disputeId}>{dispute.id}</Text>
                                    <View style={styles.statusBadge}>
                                        <Text style={styles.statusText}>{dispute.status}</Text>
                                    </View>
                                </View>
                                <Text style={styles.dateText}>Filed on {dispute.date}</Text>
                            </View>
                            <Text style={styles.amountText}>{dispute.amount}</Text>
                        </View>

                        <View style={styles.issueBox}>
                            <View style={styles.partyRow}>
                                <View style={styles.partyCol}>
                                    <Text style={styles.partyLabel}>CLIENT</Text>
                                    <Text style={styles.partyName}>{dispute.client}</Text>
                                </View>
                                <View style={styles.partyCol}>
                                    <Text style={styles.partyLabel}>CREATOR</Text>
                                    <Text style={styles.partyName}>{dispute.creator}</Text>
                                </View>
                            </View>
                            <View style={styles.issueTextCol}>
                                <Text style={styles.partyLabel}>REPORTED ISSUE</Text>
                                <Text style={styles.issueText}>{dispute.issue}</Text>
                            </View>
                        </View>

                        <View style={styles.actionRow}>
                            <TouchableOpacity style={styles.btnDanger}>
                                <Scale size={16} color="#fff" />
                                <Text style={styles.btnDangerText}>Review Evidence</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.btnOutline}>
                                <MessageSquare size={16} color="#d4d4d8" />
                                <Text style={styles.btnOutlineText}>Message Parties</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.btnSuccess}>
                                <CheckCircle size={16} color="#4ade80" />
                                <Text style={styles.btnSuccessText}>Resolve</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0e0e11',
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 32,
    },
    heroGradient: {
        padding: 24,
        borderRadius: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
        flexDirection: 'column',
        gap: 24,
    },
    heroHeader: {
        flexDirection: 'column',
        gap: 8,
    },
    heroTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    heroIcon: {
        marginTop: 4,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    heroSubtitle: {
        color: '#fca5a5',
        fontSize: 16,
    },
    escrowCard: {
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
        alignItems: 'center',
    },
    escrowLabel: {
        color: '#fca5a5',
        fontSize: 13,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: 4,
    },
    escrowValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    disputesGrid: {
        flexDirection: 'column',
        gap: 24,
    },
    disputeCard: {
        backgroundColor: '#18181b',
        borderLeftWidth: 4,
        borderLeftColor: '#ef4444',
        borderTopWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#27272a',
        borderRadius: 12,
        padding: 24,
    },
    disputeHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    idRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    disputeId: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statusBadge: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#f87171',
    },
    dateText: {
        color: '#a1a1aa',
        fontSize: 14,
    },
    amountText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    issueBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        padding: 20,
        borderRadius: 12,
        marginBottom: 24,
    },
    partyRow: {
        flexDirection: 'row',
        gap: 32,
        marginBottom: 16,
    },
    partyCol: {
        flexDirection: 'column',
    },
    partyLabel: {
        color: '#71717a',
        fontSize: 12,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    partyName: {
        color: 'white',
        fontWeight: '500',
    },
    issueTextCol: {
        flexDirection: 'column',
    },
    issueText: {
        color: '#d4d4d8',
        fontSize: 15,
        lineHeight: 22,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 12,
        flexWrap: 'wrap',
    },
    btnDanger: {
        flex: 1,
        minWidth: 140,
        padding: 12,
        backgroundColor: '#e11d48',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    btnDangerText: {
        color: 'white',
        fontWeight: '600',
    },
    btnOutline: {
        flex: 1,
        minWidth: 140,
        padding: 12,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    btnOutlineText: {
        color: '#d4d4d8',
        fontWeight: '600',
    },
    btnSuccess: {
        flex: 1,
        minWidth: 140,
        padding: 12,
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(34, 197, 94, 0.2)',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    btnSuccessText: {
        color: '#4ade80',
        fontWeight: '600',
    },
});
