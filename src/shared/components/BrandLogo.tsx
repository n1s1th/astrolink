import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {radii, spacing} from '../../theme/tokens';
import {useTheme} from '../../theme/useTheme';

const logoSource = require('../../assets/images/astrolink-logo.jpg');

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  forceLightText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  forceLightText = false,
}) => {
  const {colors} = useTheme();
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 44 : 36;
  const wordmarkSize = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
  const textColor = forceLightText ? '#F8FAFC' : colors.textPrimary;
  const accentColor = forceLightText ? '#93C5FD' : colors.primary;

  return (
    <View style={styles.container}>
      <Image
        source={logoSource}
        style={[
          styles.icon,
          {
            width: iconSize,
            height: iconSize,
            borderRadius: iconSize * 0.28,
          },
        ]}
        resizeMode="cover"
        accessibilityLabel="AstroLink logo"
      />
      <View style={styles.wordmarkRow}>
        <Text
          style={[
            styles.wordmarkLead,
            {fontSize: wordmarkSize + 2, color: textColor},
          ]}>
          A
        </Text>
        <Text
          style={[
            styles.wordmarkRest,
            {fontSize: wordmarkSize - 2, color: textColor},
          ]}>
          STRO
        </Text>
        <Text
          style={[
            styles.wordmarkRest,
            {fontSize: wordmarkSize - 2, color: accentColor},
          ]}>
          LINK
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.35)',
    borderRadius: radii.sm,
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  wordmarkLead: {
    fontWeight: '800',
    letterSpacing: 3,
  },
  wordmarkRest: {
    fontWeight: '700',
    letterSpacing: 3.5,
  },
});
