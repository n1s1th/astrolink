import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useAppDispatch} from '../../../store/hooks';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {toggleThemeAndPersist} from '../../settings/store/themeSlice';

interface AuthHeaderProps {
  activeTab: 'login' | 'register';
  subtitle: string;
  onSelectTab: (tab: 'login' | 'register') => void;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  activeTab,
  subtitle,
  onSelectTab,
}) => {
  const {colors, isDark} = useTheme();
  const dispatch = useAppDispatch();

  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        <View style={[styles.statusPill, {backgroundColor: colors.primarySoft}]}>
          <Feather name="radio" size={12} color={colors.primary} />
          <Text
            style={[
              typography.label,
              styles.statusText,
              {color: colors.primary},
            ]}>
            DEEP SPACE FEED
          </Text>
        </View>

        <Pressable
          onPress={() => dispatch(toggleThemeAndPersist())}
          accessibilityRole="button"
          accessibilityLabel={
            isDark ? 'Switch to light mode' : 'Switch to dark mode'
          }
          style={[
            styles.themeToggle,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}>
          <Feather
            name={isDark ? 'sun' : 'moon'}
            size={18}
            color={colors.textPrimary}
          />
        </Pressable>
      </View>

      <View style={styles.heroBlock}>
        <View style={[styles.orbitOuter, {borderColor: colors.border}]}>
          <View style={[styles.orbitInner, {borderColor: colors.primarySoft}]}>
            <View
              style={[styles.logoCore, {backgroundColor: colors.primary}]}>
              <Feather name="compass" size={28} color={colors.primaryText} />
            </View>
          </View>
        </View>

        <Text style={[typography.hero, {color: colors.textPrimary}]}>
          AstroLink
        </Text>
        <Text
          style={[
            typography.body,
            styles.subtitle,
            {color: colors.textSecondary},
          ]}>
          {subtitle}
        </Text>
      </View>

      <View
        style={[
          styles.segmentedTrack,
          {backgroundColor: colors.surface, borderColor: colors.border},
        ]}>
        <Pressable
          onPress={() => onSelectTab('login')}
          accessibilityRole="tab"
          accessibilityState={{selected: activeTab === 'login'}}
          style={[
            styles.segmentButton,
            activeTab === 'login'
              ? {backgroundColor: colors.primary}
              : undefined,
          ]}>
          <Text
            style={[
              typography.bodyMedium,
              styles.segmentLabel,
              {
                color:
                  activeTab === 'login'
                    ? colors.primaryText
                    : colors.textSecondary,
              },
            ]}>
            Sign In
          </Text>
        </Pressable>

        <Pressable
          onPress={() => onSelectTab('register')}
          accessibilityRole="tab"
          accessibilityState={{selected: activeTab === 'register'}}
          style={[
            styles.segmentButton,
            activeTab === 'register'
              ? {backgroundColor: colors.primary}
              : undefined,
          ]}>
          <Text
            style={[
              typography.bodyMedium,
              styles.segmentLabel,
              {
                color:
                  activeTab === 'register'
                    ? colors.primaryText
                    : colors.textSecondary,
              },
            ]}>
            Create Account
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
  },
  statusText: {
    marginLeft: spacing.xs,
  },
  themeToggle: {
    minWidth: touchTarget.minSize,
    minHeight: touchTarget.minSize,
    borderRadius: radii.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBlock: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  orbitOuter: {
    width: 96,
    height: 96,
    borderRadius: radii.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  orbitInner: {
    width: 76,
    height: 76,
    borderRadius: radii.full,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCore: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: spacing.xs,
    maxWidth: 300,
  },
  segmentedTrack: {
    flexDirection: 'row',
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.xs,
  },
  segmentButton: {
    flex: 1,
    minHeight: touchTarget.minSize,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentLabel: {
    fontWeight: '600',
  },
});
