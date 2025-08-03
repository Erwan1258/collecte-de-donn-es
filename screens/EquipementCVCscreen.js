import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EquipementCVCscreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Équipement CVC</Text>
      <Text style={styles.subtitle}>
        Ici vous pourrez ajouter et visualiser les équipements de Chauffage, Ventilation, et Climatisation.
      </Text>
      {/* Tu peux ajouter un formulaire ou une liste ici */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});
