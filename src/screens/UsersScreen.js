import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ShieldAlert, BadgeCheck, MoreVertical, Search, Filter } from 'lucide-react-native';

const mockUsers = [
    { id: 1, name: 'Alex Rivera', role: 'Creator', status: 'Active', joined: 'Jan 12, 2026', reports: 0 },
    { id: 2, name: 'TechFlow Solutions', role: 'Client', status: 'Active', joined: 'Feb 03, 2026', reports: 1 },
    { id: 3, name: 'Sarah Chen', role: 'Creator', status: 'Suspended', joined: 'Nov 15, 2025', reports: 4 },
    { id: 4, name: 'Mike Johnson', role: 'Client', status: 'Active', joined: 'Mar 22, 2026', reports: 0 },
    { id: 5, name: 'Digital Studio V', role: 'Creator', status: 'Warning', joined: 'Dec 05, 2025', reports: 2 }
];

export default function UsersScreen() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <LinearGradient
                colors={['rgba(59, 130, 246, 0.2)', 'rgba(168, 85, 247, 0.2)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroGradient}
            >
                <View style={styles.heroHeader}>
                    <View style={styles.heroTitleRow}>
                        <Text style={styles.heroTitle}>Platform Users</Text>
                        <BadgeCheck size={28} color="#3b82f6" style={styles.heroIcon} />
                    </View>
                    <Text style={styles.heroSubtitle}>Manage accounts, verify creators, and handle suspensions.</Text>
                </View>

                <View style={styles.countCard}>
                    <Text style={styles.countLabel}>Total Users</Text>
                    <Text style={styles.countValue}>12,842</Text>
                </View>
            </LinearGradient>

            <View style={styles.toolbar}>
                <View style={styles.searchWrapper}>
                    <Search size={18} color="#a1a1aa" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search users..."
                        placeholderTextColor="#a1a1aa"
                        value={searchTerm}
                        onChangeText={setSearchTerm}
                    />
                </View>
                <TouchableOpacity style={styles.filterBtn}>
                    <Filter size={18} color="#fff" />
                </TouchableOpacity>
            </View>

            <View style={styles.usersCard}>
                <View style={styles.tableHeader}>
                    <Text style={[styles.headerCell, styles.flex2]}>USER</Text>
                    <Text style={[styles.headerCell, styles.flex1]}>ROLE</Text>
                    <Text style={[styles.headerCell, styles.flex1]}>STATUS</Text>
                </View>

                {mockUsers.map((user, index) => {
                    const statusColor = user.status === 'Active' ? '#4ade80' : user.status === 'Warning' ? '#fbbf24' : '#f87171';
                    const statusBg = user.status === 'Active' ? 'rgba(34, 197, 94, 0.1)' : user.status === 'Warning' ? 'rgba(234, 179, 8, 0.1)' : 'rgba(239, 68, 68, 0.1)';

                    return (
                        <View key={user.id} style={[styles.userRow, index === mockUsers.length - 1 && styles.lastRow]}>

                            <View style={[styles.cell, styles.flex2, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
                                <LinearGradient
                                    colors={['#3b82f6', '#a855f7']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.avatar}
                                >
                                    <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
                                </LinearGradient>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.userName} numberOfLines={1}>{user.name}</Text>
                                    <Text style={styles.userJoined}>{user.joined}</Text>
                                </View>
                            </View>

                            <View style={[styles.cell, styles.flex1]}>
                                <Text style={styles.userRole}>{user.role}</Text>
                                <View style={styles.reportsRow}>
                                    {user.reports > 0 && <ShieldAlert size={12} color="#f87171" />}
                                    <Text style={[styles.reportsText, { color: user.reports > 0 ? '#f87171' : '#a1a1aa' }]}>
                                        {user.reports} report{user.reports !== 1 ? 's' : ''}
                                    </Text>
                                </View>
                            </View>

                            <View style={[styles.cell, styles.flex1, { alignItems: 'flex-start' }]}>
                                <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
                                    <Text style={[styles.statusText, { color: statusColor }]}>{user.status}</Text>
                                </View>
                            </View>

                            <TouchableOpacity style={styles.moreBtn}>
                                <MoreVertical size={18} color="#a1a1aa" />
                            </TouchableOpacity>
                        </View>
                    );
                })}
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
        color: '#a1a1aa',
        fontSize: 16,
    },
    countCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        alignItems: 'center',
    },
    countLabel: {
        color: '#a1a1aa',
        fontSize: 13,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: 4,
    },
    countValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    toolbar: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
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
        backgroundColor: '#18181b',
        borderWidth: 1,
        borderColor: '#27272a',
        paddingVertical: 12,
        paddingLeft: 40,
        paddingRight: 16,
        borderRadius: 12,
        color: 'white',
        fontSize: 14,
    },
    filterBtn: {
        backgroundColor: '#18181b',
        borderWidth: 1,
        borderColor: '#27272a',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    usersCard: {
        backgroundColor: '#18181b',
        borderWidth: 1,
        borderColor: '#27272a',
        borderRadius: 12,
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    headerCell: {
        color: '#a1a1aa',
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    flex1: {
        flex: 1,
    },
    flex2: {
        flex: 2,
    },
    cell: {
        justifyContent: 'center',
    },
    userRow: {
        flexDirection: 'row',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    lastRow: {
        borderBottomWidth: 0,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    userName: {
        color: 'white',
        fontWeight: '500',
        fontSize: 16,
        marginBottom: 2,
    },
    userJoined: {
        color: '#a1a1aa',
        fontSize: 12,
    },
    userRole: {
        color: '#d4d4d8',
        fontSize: 14,
        marginBottom: 4,
    },
    reportsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    reportsText: {
        fontSize: 12,
    },
    statusBadge: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    moreBtn: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 8,
    },
});
