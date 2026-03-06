import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, font, spacing, radius } from '../../styles/theme';

export default function Button({
    title,
    onPress,
    variant = 'primary', // 'primary', 'secondary', 'danger', 'outline'
    size = 'md',         // 'sm', 'md', 'lg'
    icon: Icon,
    disabled = false,
    style,
    textStyle,
}) {
    const isPrimary = variant === 'primary';
    const isSecondary = variant === 'secondary';
    const isDanger = variant === 'danger';
    const isOutline = variant === 'outline';

    let bg = colors.indigo;
    let textCol = colors.primary;
    let borderColor = 'transparent';

    if (isSecondary) {
        bg = colors.surfaceHover;
        textCol = colors.textPrimary;
    } else if (isDanger) {
        bg = colors.danger;
    } else if (isOutline) {
        bg = 'transparent';
        borderColor = colors.border;
        textCol = colors.textPrimary;
    }

    if (disabled) {
        bg = isOutline ? 'transparent' : colors.surface;
        textCol = colors.textMuted;
        borderColor = isOutline ? colors.surfaceHover : 'transparent';
    }

    let paddingV = spacing.md;
    let paddingH = spacing.lg;
    let fontSz = font.size.md;

    if (size === 'sm') {
        paddingV = spacing.sm;
        paddingH = spacing.md;
        fontSz = font.size.sm;
    } else if (size === 'lg') {
        paddingV = spacing.lg;
        paddingH = spacing.xl;
        fontSz = font.size.lg;
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
            style={[
                styles.container,
                {
                    backgroundColor: bg,
                    borderColor,
                    borderWidth: isOutline ? 1 : 0,
                    paddingVertical: paddingV,
                    paddingHorizontal: paddingH,
                },
                style,
            ]}
        >
            {Icon && <Icon size={fontSz * 1.2} color={textCol} style={styles.icon} />}
            <Text
                style={[
                    styles.text,
                    {
                        color: textCol,
                        fontSize: fontSz,
                    },
                    textStyle,
                ]}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.md,
    },
    icon: {
        marginRight: spacing.sm,
    },
    text: {
        fontWeight: font.weight.medium,
        textAlign: 'center',
    },
});
