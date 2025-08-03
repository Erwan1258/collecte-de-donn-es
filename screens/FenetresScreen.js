// screens/FenetresScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function FenetresScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fenêtres</Text>
      <Text>Écran à compléter</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
});
