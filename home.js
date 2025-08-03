// screens/HomeScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Application de Collecte de Données</Text>

      <Button title="Ajouter un Bâtiment" onPress={() => navigation.navigate('Ajouter Bâtiment')} />
      <Button title="Enveloppe" onPress={() => navigation.navigate('Enveloppe')} />
      <Button title="Équipement CVC" onPress={() => navigation.navigate('Équipement CVC')} />
      <Button title="Éclairage" onPress={() => navigation.navigate('Éclairage')} />
      <Button title="Source ENR" onPress={() => navigation.navigate('Source ENR')} />
      <Button title="Parois" onPress={() => navigation.navigate('Parois')} />
      <Button title="Fenetres" onPress={() => navigation.navigate('Fenetres')} />
      <Button title="Portes" onPress={() => navigation.navigate('Portes')} />
      <Button title="Plancher Bas" onPress={() => navigation.navigate('Plancher Bas')} />
      <Button title="Plancher Haut" onPress={() => navigation.navigate('Plancher Haut')} />

      <View style={{ marginTop: 20 }}>
        <Button title="Visualiser les Données" onPress={() => navigation.navigate('Visualisation')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});
