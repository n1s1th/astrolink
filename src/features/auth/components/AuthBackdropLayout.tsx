import React from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Feather from 'react-native-vector-icons/Feather';
import {BrandLogo} from '../../../shared/components/BrandLogo';
import {radii, spacing, touchTarget, typography} from '../../../theme/tokens';

const astronautBackdrop = require('../../../assets/images/auth-astronaut-bg.jpg');

interface AuthBackdropLayoutProps {
  activeTab: 'login' | 'register';
  headline: string;
  subtitle: string;
  compactHero?: boolean;
  onSelectTab: (tab: 'login' | 'register') => void;
  children: React.ReactNode;
}

export const AuthBackdropLayout: React.FC<AuthBackdropLayoutProps> = ({
  activeTab,
  headline,
  subtitle,
  compactHero = false,
  onSelectTab,
  children,
}) => {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={astronautBackdrop}
        resizeMode="cover"
        style={styles.backgroundImage}
        imageStyle={styles.backgroundImageInner}>
        <View style={styles.scrim}>
          <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
              style={styles.flex}>
              <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>
                <View style={styles.logoBar}>
                  <BrandLogo size="md" forceLightText />
                </View>

                <View
                  style={
                    compactHero ? styles.heroSpacerCompact : styles.heroSpacer
                  }
                />

                <View style={styles.headlineBlock}>
                  <Text style={styles.headline}>{headline}</Text>
                  <Text style={[typography.body, styles.subtitle]}>
                    {subtitle}
                  </Text>
                </View>

                <View style={styles.segmentedTrack}>
                  <Pressable
                    onPress={() => onSelectTab('login')}
                    accessibilityRole="tab"
                    accessibilityState={{selected: activeTab === 'login'}}
                    style={[
                      styles.segmentButton,
                      activeTab === 'login' ? styles.segmentActive : undefined,
                    ]}>
                    <Text
                      style={[
                        typography.bodyMedium,
                        styles.segmentLabel,
                        activeTab === 'login'
                          ? styles.segmentLabelActive
                          : styles.segmentLabelIdle,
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
                        ? styles.segmentActive
                        : undefined,
                    ]}>
                    <Text
                      style={[
                        typography.bodyMedium,
                        styles.segmentLabel,
                        activeTab === 'register'
                          ? styles.segmentLabelActive
                          : styles.segmentLabelIdle,
                      ]}>
                      Create Account
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.glassCard}>{children}</View>

                <View style={styles.securityNote}>
                  <Feather name="shield" size={14} color="#94A3B8" />
                  <Text style={[typography.caption, styles.securityText]}>
                    Secured with device Keychain / Keystore
                  </Text>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#06070B',
  },
  backgroundImage: {
    flex: 1,
  },
  backgroundImageInner: {
    opacity: 0.94,
  },
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(6, 7, 11, 0.28)',
  },
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  logoBar: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  heroSpacer: {
    height: 185,
  },
  heroSpacerCompact: {
    height: 92,
  },
  headlineBlock: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  subtitle: {
    color: '#CBD5E1',
    textAlign: 'center',
    marginTop: spacing.xs,
    maxWidth: 310,
  },
  segmentedTrack: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.xs,
    marginBottom: spacing.md,
  },
  segmentButton: {
    flex: 1,
    minHeight: touchTarget.minSize - 4,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    backgroundColor: '#F8FAFC',
  },
  segmentLabel: {
    fontWeight: '700',
  },
  segmentLabelActive: {
    color: '#06070B',
  },
  segmentLabelIdle: {
    color: '#CBD5E1',
  },
  glassCard: {
    backgroundColor: 'rgba(10, 14, 26, 0.84)',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderRadius: radii.xl,
    padding: spacing.xl,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  securityText: {
    color: '#94A3B8',
    marginLeft: spacing.xs,
  },
});
