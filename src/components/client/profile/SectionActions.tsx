// src/components/client/profile/SectionActions.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useAppTheme } from '../../providers/ThemeProvider';
import { SPACING, RADIUS, TYPOGRAPHY } from '../../../styles/theme';

interface SectionActionsProps {
  onProposeServices?: () => void;
  onShowProducts?: () => void;
}

export const SectionActions: React.FC<SectionActionsProps> = ({
  onProposeServices,
  onShowProducts,
}) => {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.actionsContainer}>
        <Button
          mode='contained'
          onPress={onProposeServices}
          style={[styles.actionButton, { backgroundColor: colors.primary }]}
          contentStyle={styles.actionButtonContent}
          labelStyle={[styles.actionButtonLabel, { color: colors.onPrimary }]}
          icon='scissors-cutting'
        >
          Proposer vos services
        </Button>

        <Button
          mode='outlined'
          onPress={onShowProducts}
          style={[
            styles.actionButton,
            {
              borderColor: colors.primary,
              backgroundColor: colors.surface,
            },
          ]}
          contentStyle={styles.actionButtonContent}
          labelStyle={[
            styles.actionButtonLabel,
            { color: colors.primary },
          ]}
          icon='package-variant-closed'
        >
          Mes produits
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  actionButton: {
    flex: 1,
    borderRadius: RADIUS.lg,
  },
  actionButtonContent: {
    paddingVertical: SPACING.md,
  },
  actionButtonLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});
