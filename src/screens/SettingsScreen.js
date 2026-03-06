import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Bell, Lock, FileText, Sparkles, Users, CreditCard, Settings as SettingsIcon, ShieldAlert, LogOut } from 'lucide-react-native';

const ToggleSwitch = ({ checked, onChange }) => (
    <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onChange(!checked)}
        style={[styles.toggleContainer, { backgroundColor: checked ? '#3b82f6' : '#3f3f46' }]}
    >
        <View style={[styles.toggleCircle, { transform: [{ translateX: checked ? 20 : 2 }] }]} />
    </TouchableOpacity>
);

export default function SettingsScreen({ userRole = 'client', onLogout }) {
    const [activeSection, setActiveSection] = useState('profile');

    // Shared Mocks
    const [phone, setPhone] = useState('09123456789');
    const [pushNotif, setPushNotif] = useState(true);
    const [emailNotif, setEmailNotif] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    // Admin Mocks
    const [maintenanceMode, setMaintenanceMode] = useState(false);
    const [autoSuspend, setAutoSuspend] = useState(true);
    const [commissionRate, setCommissionRate] = useState('15');

    // Navigation Sections
    const activeSections = useMemo(() => {
        const base = [
            { id: 'profile', label: 'Personal Info', icon: User },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'security', label: 'Security', icon: Lock },
        ];

        const creator = [
            { id: 'creator-profile', label: 'Creator Profile', icon: Sparkles },
            { id: 'network', label: 'Followers', icon: Users },
            { id: 'payout-methods', label: 'Payout Methods', icon: CreditCard },
        ];

        const client = [
            { id: 'network', label: 'Following', icon: Users },
            { id: 'payment-methods', label: 'Payment Methods', icon: CreditCard },
        ];

        const admin = [
            { id: 'platform-config', label: 'Platform Config', icon: SettingsIcon },
            { id: 'system-logs', label: 'System Logs', icon: ShieldAlert },
        ];

        let sections = [...base];
        if (userRole === 'admin') {
            sections = sections.filter(s => s.id !== 'notifications');
            sections = [...sections, ...admin];
        } else if (userRole === 'creator') {
            sections = [...sections, ...creator];
        } else if (userRole === 'client') {
            sections = [...sections, ...client];
        }

        sections.push({ id: 'support', label: 'Support & Data', icon: FileText });
        return sections;
    }, [userRole]);

    // Make sure we have a valid active section if role changes
    if (!activeSections.find(s => s.id === activeSection)) {
        setActiveSection(activeSections[0].id);
    }

    const renderContent = () => {
        if (activeSection === 'profile') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.profileHeaderRow}>
                        <LinearGradient
                            colors={['#3b82f6', '#a855f7']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.profileAvatar}
                        >
                            <Text style={styles.profileAvatarText}>U</Text>
                        </LinearGradient>
                        <View style={styles.profileHeaderContent}>
                            <TouchableOpacity style={styles.btnOutlineOutline}>
                                <Text style={styles.btnOutlineOutlineText}>Change Photo</Text>
                            </TouchableOpacity>
                            <Text style={styles.helpText}>JPG, GIF or PNG. 1MB max.</Text>
                        </View>
                    </View>

                    <View style={styles.formRow}>
                        <View style={styles.formGroupHalf}>
                            <Text style={styles.label}>First Name</Text>
                            <TextInput style={styles.input} defaultValue="Test" placeholderTextColor="#a1a1aa" />
                        </View>
                        <View style={styles.formGroupHalf}>
                            <Text style={styles.label}>Last Name</Text>
                            <TextInput style={styles.input} defaultValue="User" placeholderTextColor="#a1a1aa" />
                        </View>
                    </View>

                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Email Address</Text>
                        <TextInput style={styles.input} defaultValue="user@example.com" placeholderTextColor="#a1a1aa" keyboardType="email-address" />
                    </View>

                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Phone Number</Text>
                        <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholderTextColor="#a1a1aa" keyboardType="phone-pad" />
                    </View>

                    <TouchableOpacity style={styles.btnPrimary}>
                        <Text style={styles.btnPrimaryText}>Save Changes</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        if (activeSection === 'notifications') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.toggleRowBorder}>
                        <View style={styles.toggleTextCol}>
                            <Text style={styles.rowTitle}>Push Notifications</Text>
                            <Text style={styles.rowSubtitle}>Receive real-time alerts on your device for active order updates.</Text>
                        </View>
                        <ToggleSwitch checked={pushNotif} onChange={setPushNotif} />
                    </View>
                    <View style={styles.toggleRow}>
                        <View style={styles.toggleTextCol}>
                            <Text style={styles.rowTitle}>Email Updates</Text>
                            <Text style={styles.rowSubtitle}>Receive daily digests and promotional materials to your inbox.</Text>
                        </View>
                        <ToggleSwitch checked={emailNotif} onChange={setEmailNotif} />
                    </View>
                </View>
            );
        }

        if (activeSection === 'security') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Current Password</Text>
                        <TextInput style={styles.input} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry placeholderTextColor="#a1a1aa" />
                    </View>
                    <View style={styles.formRow}>
                        <View style={styles.formGroupHalf}>
                            <Text style={styles.label}>New Password</Text>
                            <TextInput style={styles.input} value={newPassword} onChangeText={setNewPassword} secureTextEntry placeholderTextColor="#a1a1aa" />
                        </View>
                        <View style={styles.formGroupHalf}>
                            <Text style={styles.label}>Confirm New</Text>
                            <TextInput style={styles.input} secureTextEntry placeholderTextColor="#a1a1aa" />
                        </View>
                    </View>
                    <TouchableOpacity style={styles.btnPrimary}>
                        <Text style={styles.btnPrimaryText}>Update Password</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        if (activeSection === 'support') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.dangerZone}>
                        <Text style={styles.dangerZoneTitle}>Danger Zone</Text>
                        <Text style={styles.dangerZoneSubtitle}>Permanently delete your account and all associated data. This action cannot be undone.</Text>
                        <TouchableOpacity style={styles.btnDangerSolid}>
                            <Text style={styles.btnDangerSolidText}>Delete Account</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            );
        }

        // --- CREATOR SPECIFIC ---
        if (activeSection === 'creator-profile') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Professional Bio</Text>
                        <TextInput style={[styles.input, styles.textArea]} defaultValue="Senior UX Designer with 5 years of experience." multiline numberOfLines={4} textAlignVertical="top" placeholderTextColor="#a1a1aa" />
                    </View>
                    <View style={styles.formRow}>
                        <View style={styles.formGroupHalf}>
                            <Text style={styles.label}>Portfolio URL</Text>
                            <TextInput style={styles.input} defaultValue="https://myportfolio.com" placeholderTextColor="#a1a1aa" />
                        </View>
                        <View style={styles.formGroupHalf}>
                            <Text style={styles.label}>Hourly Rate (₱)</Text>
                            <TextInput style={styles.input} defaultValue="750" keyboardType="numeric" placeholderTextColor="#a1a1aa" />
                        </View>
                    </View>
                    <TouchableOpacity style={[styles.btnPrimary, { backgroundColor: '#a855f7' }]}>
                        <Text style={styles.btnPrimaryText}>Update Creator Profile</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        // --- ADMIN SPECIFIC ---
        if (activeSection === 'platform-config') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.toggleRowBorder}>
                        <View style={styles.toggleTextCol}>
                            <Text style={styles.rowTitle}>Under Maintenance Mode</Text>
                            <Text style={styles.rowSubtitle}>Restricts login access to Admin accounts only while deploying updates.</Text>
                        </View>
                        <ToggleSwitch checked={maintenanceMode} onChange={setMaintenanceMode} />
                    </View>
                    <View style={styles.toggleRowBorder}>
                        <View style={styles.toggleTextCol}>
                            <Text style={styles.rowTitle}>Automated Suspensions</Text>
                            <Text style={styles.rowSubtitle}>Automatically suspend creators whose report threshold exceeds 5.</Text>
                        </View>
                        <ToggleSwitch checked={autoSuspend} onChange={setAutoSuspend} />
                    </View>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Global Platform Commission Rate (%)</Text>
                        <TextInput style={[styles.input, { width: 120 }]} value={commissionRate} onChangeText={setCommissionRate} keyboardType="numeric" placeholderTextColor="#a1a1aa" />
                    </View>
                    <TouchableOpacity style={[styles.btnPrimary, { backgroundColor: '#10b981' }]}>
                        <Text style={styles.btnPrimaryText}>Save Configurations</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        if (activeSection === 'system-logs') {
            const logs = [
                { id: 'ERR091', time: '10:45 AM', event: 'Failed API Handshake', source: 'Stripe Gateway' },
                { id: 'SEC042', time: '09:12 AM', event: 'Anomalous Login Attempt', source: 'IP 192.168.x.x' },
                { id: 'SEC043', time: '09:10 AM', event: 'Anomalous Login Attempt', source: 'IP 192.168.x.x' }
            ];
            return (
                <View style={styles.sectionContainer}>
                    <Text style={styles.helpTextLogs}>Review flagged system anomalies and server events from the last 24 hours.</Text>
                    <View style={styles.logsList}>
                        {logs.map(log => (
                            <View key={log.id} style={styles.logItem}>
                                <Text style={styles.logTime}>{log.time}</Text>
                                <Text style={styles.logEvent}>{log.event}</Text>
                                <Text style={styles.logSource}>{log.source}</Text>
                            </View>
                        ))}
                    </View>
                    <TouchableOpacity style={[styles.btnOutlineOutline, { alignSelf: 'center', marginTop: 8 }]}>
                        <Text style={[styles.btnOutlineOutlineText, { color: '#a1a1aa' }]}>Export Logs CSV</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        // --- SHARED / GENERIC LISTS ---
        if (activeSection === 'payment-methods' || activeSection === 'payout-methods') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.cardItem}>
                        <View style={styles.cardItemLeft}>
                            <CreditCard size={24} color="#a1a1aa" />
                            <View>
                                <Text style={styles.cardNumber}>•••• •••• •••• 4242</Text>
                                <Text style={styles.cardExpiry}>Expires 12/28</Text>
                            </View>
                        </View>
                        <View style={styles.primaryBadge}>
                            <Text style={styles.primaryBadgeText}>Primary</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.btnDashed}>
                        <Text style={styles.btnDashedText}>+ Link New Account</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        if (activeSection === 'network') {
            return (
                <View style={styles.sectionContainer}>
                    <View style={styles.networkItem}>
                        <View style={styles.networkAvatar}>
                            <Text style={styles.networkAvatarText}>J</Text>
                        </View>
                        <View style={styles.networkInfo}>
                            <Text style={styles.networkName}>Jane Doe</Text>
                            <Text style={styles.networkJob}>Full Stack Developer</Text>
                        </View>
                        <TouchableOpacity style={styles.btnRemove}>
                            <Text style={styles.btnRemoveText}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            );
        }
    };

    const currentSectionLabel = activeSections.find(s => s.id === activeSection)?.label || activeSection;

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Settings</Text>
                <Text style={styles.headerSubtitle}>Manage your account settings and preferences.</Text>
            </View>

            <View style={styles.navWrapper}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navScroll}>
                    {activeSections.map((section) => {
                        const Icon = section.icon;
                        const isActive = activeSection === section.id;
                        return (
                            <TouchableOpacity
                                key={section.id}
                                style={[styles.navTab, isActive && styles.navTabActive]}
                                onPress={() => setActiveSection(section.id)}
                            >
                                <Icon size={16} color={isActive ? '#fff' : '#a1a1aa'} />
                                <Text style={[styles.navTabText, isActive && styles.navTabTextActive]}>
                                    {section.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <View style={styles.contentCard}>
                <View style={styles.contentCardHeader}>
                    <Text style={styles.contentCardTitle}>{currentSectionLabel}</Text>
                </View>
                {renderContent()}
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
                <LogOut size={20} color="#f87171" />
                <Text style={styles.logoutBtnText}>Log Out</Text>
            </TouchableOpacity>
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
    header: {
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },
    headerSubtitle: {
        color: '#a1a1aa',
        fontSize: 16,
    },
    navWrapper: {
        marginBottom: 24,
    },
    navScroll: {
        gap: 8,
    },
    navTab: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    navTabActive: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    navTabText: {
        color: '#a1a1aa',
        fontSize: 14,
        fontWeight: '500',
    },
    navTabTextActive: {
        color: 'white',
    },
    contentCard: {
        backgroundColor: '#18181b',
        borderWidth: 1,
        borderColor: '#27272a',
        borderRadius: 16,
        overflow: 'hidden',
    },
    contentCardHeader: {
        padding: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    contentCardTitle: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    sectionContainer: {
        padding: 24,
        flexDirection: 'column',
        gap: 24,
    },
    profileHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 24,
    },
    profileAvatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileAvatarText: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
    },
    profileHeaderContent: {
        flexDirection: 'column',
        gap: 8,
    },
    btnOutlineOutline: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    btnOutlineOutlineText: {
        color: 'white',
        fontSize: 14,
    },
    helpText: {
        color: '#a1a1aa',
        fontSize: 13,
    },
    formRow: {
        flexDirection: 'row',
        gap: 16,
    },
    formGroupHalf: {
        flex: 1,
    },
    formGroup: {
        flexDirection: 'column',
    },
    label: {
        color: '#a1a1aa',
        fontSize: 14,
        marginBottom: 8,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        color: 'white',
        fontSize: 15,
    },
    textArea: {
        minHeight: 100,
    },
    btnPrimary: {
        backgroundColor: '#3b82f6',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    btnPrimaryText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 15,
    },
    toggleContainer: {
        width: 44,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
    },
    toggleCircle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: 'white',
    },
    toggleRowBorder: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    toggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    toggleTextCol: {
        flex: 1,
        paddingRight: 16,
    },
    rowTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 4,
    },
    rowSubtitle: {
        color: '#a1a1aa',
        fontSize: 14,
        lineHeight: 20,
    },
    dangerZone: {
        padding: 24,
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        borderWidth: 1,
        borderColor: '#ef4444',
        borderRadius: 12,
    },
    dangerZoneTitle: {
        color: '#f87171',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    dangerZoneSubtitle: {
        color: '#fca5a5',
        fontSize: 14,
        marginBottom: 16,
        lineHeight: 20,
    },
    btnDangerSolid: {
        backgroundColor: '#ef4444',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    btnDangerSolidText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 15,
    },
    helpTextLogs: {
        color: '#a1a1aa',
        fontSize: 15,
        marginBottom: 16,
    },
    logsList: {
        flexDirection: 'column',
        gap: 12,
    },
    logItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        borderLeftWidth: 3,
        borderLeftColor: '#ef4444',
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
    },
    logTime: {
        color: '#a1a1aa',
        fontSize: 13,
        width: 70,
    },
    logEvent: {
        color: 'white',
        fontWeight: '500',
        flex: 1,
        fontSize: 15,
    },
    logSource: {
        color: '#fca5a5',
        fontSize: 13,
        textAlign: 'right',
    },
    cardItem: {
        padding: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    cardItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    cardNumber: {
        color: 'white',
        fontSize: 16,
        marginBottom: 4,
    },
    cardExpiry: {
        color: '#a1a1aa',
        fontSize: 13,
    },
    primaryBadge: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderRadius: 4,
    },
    primaryBadgeText: {
        color: '#3b82f6',
        fontSize: 12,
        fontWeight: 'bold',
    },
    btnDashed: {
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderStyle: 'dashed',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    btnDashedText: {
        color: 'white',
        fontWeight: '500',
        fontSize: 15,
    },
    networkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderRadius: 8,
        gap: 16,
    },
    networkAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#3b82f6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    networkAvatarText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    networkInfo: {
        flex: 1,
    },
    networkName: {
        color: 'white',
        fontSize: 16,
        marginBottom: 4,
    },
    networkJob: {
        color: '#a1a1aa',
        fontSize: 13,
    },
    btnRemove: {
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
    },
    btnRemoveText: {
        color: '#f87171',
        fontSize: 13,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 32,
        paddingVertical: 16,
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
        borderRadius: 12,
    },
    logoutBtnText: {
        color: '#f87171',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
