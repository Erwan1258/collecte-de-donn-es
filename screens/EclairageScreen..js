import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EclairageScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Éclairage</Text>
      <Text style={styles.subtitle}>
        Gérez ici les équipements d’éclairage du bâtiment (type, puissance, localisation…).
      </Text>
      {/* Tu peux ajouter ici un formulaire ou une liste */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});
