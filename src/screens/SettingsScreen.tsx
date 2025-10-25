import React from 'react';
import {View, Text, StyleSheet, SafeAreaView, ScrollView, Pressable} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useTheme} from '../hooks/useTheme';
import {useIAPStore} from '../stores/iapStore';
import {Button} from '../components/Button';
import {Card} from '../components/Card';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export default function SettingsScreen({navigation}: Props) {
  const theme = useTheme();
  const {proFeatures, products, loadProducts, purchaseProduct} = useIAPStore();

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={[styles.header, {backgroundColor: theme.colors.surface}]}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={[theme.typography.body, {color: theme.colors.primary}]}>Back</Text>
        </Pressable>
        <Text style={[theme.typography.headline, {color: theme.colors.text}]}>Settings</Text>
        <View style={{width: 50}} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Pro Features Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.title2, {color: theme.colors.text, marginBottom: 16}]}>
            Pro Features
          </Text>

          {proFeatures.unlocked ? (
            <Card>
              <Text style={[theme.typography.headline, {color: theme.colors.success}]}>
                Pro Version Active
              </Text>
              <Text style={[theme.typography.body, {color: theme.colors.textSecondary, marginTop: 8}]}>
                You have access to all premium features
              </Text>
            </Card>
          ) : (
            <Card>
              <Text style={[theme.typography.headline, {color: theme.colors.text}]}>
                Upgrade to Pro
              </Text>
              <Text style={[theme.typography.body, {color: theme.colors.textSecondary, marginTop: 8}]}>
                • Advanced sculpting brushes{'\n'}
                • Boolean operations{'\n'}
                • Premium materials{'\n'}
                • Unlimited exports
              </Text>
              <Button
                title="Upgrade - $9.99"
                onPress={() => purchaseProduct('modeler3d.pro')}
                style={{marginTop: 16}}
              />
            </Card>
          )}
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={[theme.typography.title2, {color: theme.colors.text, marginBottom: 16}]}>
            About
          </Text>
          <Card>
            <View style={styles.infoRow}>
              <Text style={[theme.typography.body, {color: theme.colors.textSecondary}]}>
                Version
              </Text>
              <Text style={[theme.typography.body, {color: theme.colors.text}]}>1.0.0</Text>
            </View>
            <View style={[styles.infoRow, {marginTop: 12}]}>
              <Text style={[theme.typography.body, {color: theme.colors.textSecondary}]}>
                Build
              </Text>
              <Text style={[theme.typography.body, {color: theme.colors.text}]}>
                Production
              </Text>
            </View>
          </Card>
        </View>

        {/* Privacy */}
        <View style={styles.section}>
          <Text style={[theme.typography.title2, {color: theme.colors.text, marginBottom: 16}]}>
            Privacy
          </Text>
          <Card>
            <Text style={[theme.typography.body, {color: theme.colors.text}]}>
              All data is stored locally on your device. No data is sent to external servers.
            </Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
