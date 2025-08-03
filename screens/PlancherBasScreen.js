import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PlancherBasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Plancher Bas</Text>
      <Text>Écran à compléter</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
});
