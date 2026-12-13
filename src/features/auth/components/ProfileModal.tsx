import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {AppButton} from '../../../shared/components/AppButton';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';
import {useTheme} from '../../../theme/useTheme';
import {AuthUser} from '../types/auth.types';

interface ProfileModalProps {
  visible: boolean;
  user: AuthUser | null;
  onClose: () => void;
  onToggleTheme: () => void;
  onLogout: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  visible,
  user,
  onClose,
  onToggleTheme,
  onLogout,
}) => {
  const {colors, isDark} = useTheme();
  const fullName = user
    ? `${user.firstName} ${user.lastName}`.trim() || user.username
    : 'Explorer';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[
            styles.sheet,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}
          onPress={() => undefined}>
          <View style={styles.headerRow}>
            <Text style={[typography.subtitle, {color: colors.textPrimary}]}>
              Explorer Profile
            </Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close profile"
              style={styles.closeButton}>
              <Feather name="x" size={20} color={colors.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.identityBlock}>
            {user?.image ? (
              <Image
                source={{uri: user.image}}
                style={[
                  styles.avatar,
                  {
                    backgroundColor: colors.surfaceElevated,
                    borderColor: colors.primary,
                  },
                ]}
              />
            ) : (
              <View
                style={[
                  styles.avatar,
                  styles.avatarFallback,
                  {
                    backgroundColor: colors.primarySoft,
                    borderColor: colors.primary,
                  },
                ]}>
                <Feather name="user" size={28} color={colors.primary} />
              </View>
            )}
            <Text style={[typography.title, {color: colors.textPrimary}]}>
              {fullName}
            </Text>
            {user?.username ? (
              <Text style={[typography.body, {color: colors.primary}]}>
                @{user.username}
              </Text>
            ) : null}
            {user?.email ? (
              <Text
                style={[
                  typography.caption,
                  styles.email,
                  {color: colors.textSecondary},
                ]}>
                {user.email}
              </Text>
            ) : null}
          </View>

          <View
            style={[
              styles.securityCard,
              {
                backgroundColor: colors.successSoft,
                borderColor: colors.success,
              },
            ]}>
            <Feather name="shield" size={18} color={colors.success} />
            <View style={styles.securityTextBlock}>
              <Text style={[typography.label, {color: colors.success}]}>
                KEYCHAIN / KEYSTORE PROTECTED
              </Text>
              <Text
                style={[
                  typography.caption,
                  {color: colors.textSecondary},
                ]}>
                Your auth token is stored securely in hardware-backed OS
                storage and wiped on sign-out.
              </Text>
            </View>
          </View>

          <AppButton
            label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            iconName={isDark ? 'sun' : 'moon'}
            variant="secondary"
            onPress={onToggleTheme}
            style={styles.themeButton}
          />

          <AppButton
            label="Sign Out"
            iconName="log-out"
            variant="danger"
            onPress={() => {
              onClose();
              onLogout();
            }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.72)',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  sheet: {
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  closeButton: {
    minWidth: touchTarget.minSize,
    minHeight: touchTarget.minSize,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -spacing.sm,
  },
  identityBlock: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radii.full,
    borderWidth: 2,
    marginBottom: spacing.sm,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  email: {
    marginTop: spacing.xs,
  },
  securityCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  securityTextBlock: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  themeButton: {
    marginBottom: spacing.sm,
  },
});
