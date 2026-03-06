import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, SafeAreaView } from 'react-native';
import { Mail, Lock } from 'lucide-react-native';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { colors, font, spacing } from '../styles/theme';

export default function LoginScreen({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // Very simple mocked login
    const handleLogin = (role) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onLogin(role); // Use role passed directly for quick testing
        }, 600);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.content}>
                        <View style={styles.headerContainer}>
                            <View style={styles.logoContainer}>
                                <Text style={styles.logoText}>C</Text>
                            </View>
                            <Text style={styles.title}>Welcome to Createch</Text>
                            <Text style={styles.subtitle}>Sign in to your account</Text>
                        </View>

                        <View style={styles.formContainer}>
                            <Input
                                label="Email"
                                icon={Mail}
                                placeholder="you@example.com"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <Input
                                label="Password"
                                icon={Lock}
                                placeholder="••••••••"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />

                            <Button
                                title={loading ? "Logging in..." : "Login"}
                                onPress={() => handleLogin('creator')}
                                style={styles.loginBtn}
                                disabled={loading}
                            />

                            <View style={styles.demoAccountsContainer}>
                                <Text style={styles.demoTitle}>Quick Login (Demo)</Text>
                                <View style={styles.demoButtonsRow}>
                                    <Button
                                        title="Creator"
                                        variant="outline"
                                        size="sm"
                                        onPress={() => handleLogin('creator')}
                                        style={styles.demoBtn}
                                    />
                                    <Button
                                        title="Client"
                                        variant="outline"
                                        size="sm"
                                        onPress={() => handleLogin('client')}
                                        style={styles.demoBtn}
                                    />
                                    <Button
                                        title="Admin"
                                        variant="outline"
                                        size="sm"
                                        onPress={() => handleLogin('admin')}
                                        style={styles.demoBtn}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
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
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing.xl,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    logoContainer: {
        width: 64,
        height: 64,
        borderRadius: 16,
        backgroundColor: colors.indigo,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.lg,
    },
    logoText: {
        color: colors.primary,
        fontSize: 32,
        fontWeight: font.weight.bold,
    },
    title: {
        color: colors.textPrimary,
        fontSize: font.size.xxl,
        fontWeight: font.weight.bold,
        marginBottom: spacing.xs,
    },
    subtitle: {
        color: colors.textSecondary,
        fontSize: font.size.md,
    },
    formContainer: {
        width: '100%',
    },
    loginBtn: {
        marginTop: spacing.md,
        marginBottom: spacing.xl,
    },
    demoAccountsContainer: {
        marginTop: spacing.lg,
        alignItems: 'center',
    },
    demoTitle: {
        color: colors.textMuted,
        fontSize: font.size.sm,
        marginBottom: spacing.md,
    },
    demoButtonsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: spacing.sm,
    },
    demoBtn: {
        minWidth: 90,
    },
});
