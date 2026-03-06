import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
    CheckCircle2, Briefcase, Banknote, Search, Filter, Clock,
    Target, CreditCard, Star, ArrowRight,
    Users, BarChart3, AlertTriangle, ShieldCheck
} from 'lucide-react-native';

const CreatorDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <View style={styles.dashboard}>
            <LinearGradient
                colors={['rgba(59, 130, 246, 0.2)', 'rgba(168, 85, 247, 0.2)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.heroGradient}
            >
                <Text style={styles.heroTitle}>Creator Hub</Text>
                <Text style={styles.heroSubtitle}>Manage your services and track your freelance business.</Text>
            </LinearGradient>

            <View style={styles.statsGrid}>
                <TouchableOpacity style={styles.glassCardHover}>
                    <View style={styles.statCardInner}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(56, 189, 248, 0.1)' }]}>
                            <CheckCircle2 size={28} color="#38bdf8" />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>SERVICES COMPLETED</Text>
                            <Text style={styles.statValue}>0</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.glassCardHover}>
                    <View style={styles.statCardInner}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                            <Briefcase size={28} color="#a855f7" />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>ACTIVE PROJECTS</Text>
                            <Text style={styles.statValue}>0</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.glassCardHover}>
                    <View style={styles.statCardInner}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(34, 197, 94, 0.1)' }]}>
                            <Banknote size={28} color="#22c55e" />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>REVENUE</Text>
                            <Text style={styles.statValue}>₱0</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>

            <View style={styles.glassCard}>
                <View style={styles.glassCardHeader}>
                    <Text style={styles.sectionTitle}>Active Orders</Text>
                    <View style={styles.controlsRow}>
                        <View style={styles.searchWrapper}>
                            <Search size={16} color="#71717a" style={styles.searchIcon} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search..."
                                placeholderTextColor="#71717a"
                                value={searchTerm}
                                onChangeText={setSearchTerm}
                            />
                        </View>
                        <View style={styles.filterWrapper}>
                            <Text style={styles.filterText}>All Status</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.glassCardBody}>
                    <View style={styles.emptyState}>
                        <Filter size={32} color="#71717a" style={{ opacity: 0.5, marginBottom: 16 }} />
                        <Text style={{ color: '#71717a' }}>No active orders found.</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const AdminDashboard = () => (
    <View style={styles.dashboard}>
        <LinearGradient
            colors={['rgba(244, 63, 94, 0.2)', 'rgba(168, 85, 247, 0.2)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.heroGradient}
        >
            <View style={styles.heroTitleRow}>
                <ShieldCheck size={36} color="#f43f5e" />
                <Text style={[styles.heroTitle, { marginLeft: 12, marginBottom: 0 }]}>Admin Command</Text>
            </View>
            <Text style={[styles.heroSubtitle, { marginTop: 8 }]}>Platform health, active disputes, and user metrics.</Text>
        </LinearGradient>

        <View style={styles.statsGrid}>
            <TouchableOpacity style={styles.glassCardHover}>
                <View style={styles.statCardInner}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(244, 63, 94, 0.1)' }]}>
                        <Users size={28} color="#f43f5e" />
                    </View>
                    <View>
                        <Text style={styles.statLabel}>TOTAL USERS</Text>
                        <Text style={styles.statValue}>1,245</Text>
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.glassCardHover}>
                <View style={styles.statCardInner}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                        <BarChart3 size={28} color="#a855f7" />
                    </View>
                    <View>
                        <Text style={styles.statLabel}>PLATFORM REVENUE</Text>
                        <Text style={styles.statValue}>₱124,500</Text>
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.glassCardHover, { borderColor: 'rgba(239, 68, 68, 0.3)' }]}>
                <View style={styles.statCardInner}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(239, 68, 68, 0.2)' }]}>
                        <AlertTriangle size={28} color="#ef4444" />
                    </View>
                    <View>
                        <Text style={[styles.statLabel, { color: '#fca5a5' }]}>ACTIVE DISPUTES</Text>
                        <Text style={[styles.statValue, { color: '#f87171' }]}>5</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>

        <View style={styles.glassCard}>
            <View style={styles.glassCardHeader}>
                <Text style={styles.sectionTitle}>Platform Activity Alerts</Text>
            </View>
            <View style={styles.glassCardBody}>
                <View style={[styles.alertItem, styles.alertDanger]}>
                    <View style={styles.alertContentRow}>
                        <View style={[styles.alertIconBox, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
                            <AlertTriangle size={20} color="#ef4444" />
                        </View>
                        <View style={styles.alertTexts}>
                            <Text style={styles.alertTitle}>Dispute Raised: Order #ORD-789</Text>
                            <Text style={styles.alertSubtitle}>Client flagged an issue with recent delivery.</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.dangerBtn}>
                        <Text style={styles.dangerBtnText}>Review Case</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.alertItem}>
                    <View style={styles.alertContentRow}>
                        <View style={[styles.alertIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                            <Users size={20} color="#a855f7" />
                        </View>
                        <View style={styles.alertTexts}>
                            <Text style={styles.alertTitle}>Registration Spike</Text>
                            <Text style={styles.alertSubtitle}>Unusual volume of new Creator registrations (50+ in last hour).</Text>
                        </View>
                    </View>
                    <Text style={styles.alertTime}>1hr ago</Text>
                </View>
            </View>
        </View>
    </View>
);

const ClientDashboard = () => (
    <View style={styles.dashboard}>
        <LinearGradient
            colors={['rgba(16, 185, 129, 0.2)', 'rgba(59, 130, 246, 0.2)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.heroGradient}
        >
            <Text style={styles.heroTitle}>Welcome, Client!</Text>
            <Text style={styles.heroSubtitle}>Manage your hired creators and active contracts.</Text>
        </LinearGradient>

        <View style={styles.statsGrid}>
            <TouchableOpacity style={styles.glassCardHover}>
                <View style={styles.statCardInner}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(56, 189, 248, 0.1)' }]}>
                        <Target size={28} color="#38bdf8" />
                    </View>
                    <View>
                        <Text style={styles.statLabel}>PROJECTS HIRED</Text>
                        <Text style={styles.statValue}>12</Text>
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.glassCardHover}>
                <View style={styles.statCardInner}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                        <CreditCard size={28} color="#10b981" />
                    </View>
                    <View>
                        <Text style={styles.statLabel}>TOTAL SPENT</Text>
                        <Text style={styles.statValue}>₱45,200</Text>
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.glassCardHover}>
                <View style={styles.statCardInner}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(250, 204, 21, 0.1)' }]}>
                        <Clock size={28} color="#facc15" />
                    </View>
                    <View>
                        <Text style={styles.statLabel}>PENDING APPROVALS</Text>
                        <Text style={styles.statValue}>2</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>

        <View style={styles.clientGrid}>
            <View style={styles.glassCard}>
                <View style={[styles.glassCardHeader, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
                    <Text style={styles.sectionTitle}>Favorite Creators</Text>
                    <TouchableOpacity style={styles.glassTabActive}>
                        <Text style={styles.glassTabText}>View All</Text>
                        <ArrowRight size={14} color="#fff" style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.favoritesScroll}>
                    {[1, 2, 3].map((i) => (
                        <View key={i} style={styles.creatorCard}>
                            <View style={styles.creatorAvatar} />
                            <Text style={styles.creatorName}>Creator Name</Text>
                            <View style={styles.ratingRow}>
                                <Star size={12} color="#fbbf24" fill="#fbbf24" />
                                <Text style={styles.ratingText}>4.9</Text>
                            </View>
                        </View>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.glassCard}>
                <View style={styles.glassCardHeader}>
                    <Text style={styles.sectionTitle}>Active Hires</Text>
                </View>
                <View style={styles.glassCardBody}>
                    <View style={styles.hireItem}>
                        <View>
                            <Text style={styles.hireTitle}>E-Commerce App UI</Text>
                            <Text style={styles.hireSubtitle}>Creator: Jane Doe • ₱15,000</Text>
                        </View>
                        <View style={styles.badgeInProgress}>
                            <Text style={styles.badgeLabelInProgress}>IN PROGRESS</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    </View>
);

export default function DashboardScreen({ userRole }) {

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            {userRole === 'creator' && <CreatorDashboard />}
            {userRole === 'admin' && <AdminDashboard />}
            {userRole === 'client' && <ClientDashboard />}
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
    dashboard: {
        flexDirection: 'column',
        gap: 32,
    },
    heroGradient: {
        padding: 32,
        paddingHorizontal: 32,
        borderRadius: 20,
        marginBottom: 8,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },
    heroTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    heroSubtitle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 16,
    },
    statsGrid: {
        flexDirection: 'column',
        gap: 24,
    },
    glassCardHover: {
        backgroundColor: '#18181b',
        borderWidth: 1,
        borderColor: '#27272a',
        borderRadius: 16,
        padding: 24,
    },
    statCardInner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    iconBox: {
        padding: 16,
        borderRadius: 16,
    },
    statLabel: {
        color: '#a1a1aa',
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
    },
    glassCard: {
        backgroundColor: '#18181b',
        borderWidth: 1,
        borderColor: '#27272a',
        borderRadius: 16,
        overflow: 'hidden',
    },
    glassCardHeader: {
        padding: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    glassCardBody: {
        padding: 24,
    },
    sectionTitle: {
        fontSize: 20,
        color: 'white',
        fontWeight: '600',
    },
    controlsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        gap: 16,
    },
    searchWrapper: {
        flex: 1,
        position: 'relative',
        justifyContent: 'center',
    },
    searchIcon: {
        position: 'absolute',
        left: 12,
        zIndex: 1,
    },
    searchInput: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        paddingVertical: 10,
        paddingLeft: 40,
        paddingRight: 16,
        borderRadius: 8,
        color: 'white',
        fontSize: 14,
    },
    filterWrapper: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    filterText: {
        color: 'white',
        fontSize: 14,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 48,
    },
    alertItem: {
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        flexDirection: 'column',
        gap: 16,
        marginBottom: 16,
    },
    alertDanger: {
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    alertContentRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 16,
    },
    alertIconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    alertTexts: {
        flex: 1,
    },
    alertTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 4,
    },
    alertSubtitle: {
        color: '#a1a1aa',
        fontSize: 14,
    },
    dangerBtn: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        backgroundColor: '#ef4444',
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    dangerBtnText: {
        color: 'white',
        fontWeight: '500',
    },
    alertTime: {
        color: '#a1a1aa',
        fontSize: 14,
        alignSelf: 'flex-start',
    },
    clientGrid: {
        flexDirection: 'column',
        gap: 32,
    },
    glassTabActive: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: '#ffffff',
        paddingBottom: 4,
    },
    glassTabText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '500',
    },
    favoritesScroll: {
        padding: 24,
        gap: 16,
    },
    creatorCard: {
        width: 140,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        paddingVertical: 24,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    creatorAvatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#27272a',
        marginBottom: 12,
    },
    creatorName: {
        color: 'white',
        fontSize: 14,
        marginBottom: 4,
        textAlign: 'center',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    ratingText: {
        color: '#fbbf24',
        fontSize: 12,
        fontWeight: '500',
    },
    hireItem: {
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap',
    },
    hireTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 4,
    },
    hireSubtitle: {
        color: '#a1a1aa',
        fontSize: 14,
    },
    badgeInProgress: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: 'rgba(56, 189, 248, 0.1)',
    },
    badgeLabelInProgress: {
        color: '#38bdf8',
        fontSize: 12,
        fontWeight: '600',
    },
});
