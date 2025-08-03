import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Button, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import db from './src/database';

export default function VisualisationScreen() {
  const [batiments, setBatiments] = useState([]);
  const navigation = useNavigation();

  const chargerBatiments = () => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Batiments',
        [],
        (_, { rows }) => setBatiments(rows._array),
        (_, error) => console.error('Erreur chargement:', error)
      );
    });
  };

  const supprimerBatiment = (id) => {
    Alert.alert(
      'Confirmation',
      'Supprimer ce bâtiment ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer', style: 'destructive', onPress: () => {
            db.transaction(tx => {
              tx.executeSql('DELETE FROM Batiments WHERE ID_batiment = ?', [id],
                () => {
                  Alert.alert('Bâtiment supprimé');
                  chargerBatiments();
                },
                (_, error) => console.error('Erreur suppression :', error)
              );
            });
          }
        }
      ]
    );
  };

  useEffect(() => {
    chargerBatiments();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bâtiments enregistrés</Text>

      <View style={styles.buttonRow}>
        <Button title="Rafraîchir" onPress={chargerBatiments} />
        <Button title="Ajouter" onPress={() => navigation.navigate("Ajouter Bâtiment")} />
      </View>

      {batiments.length === 0 ? (
        <Text style={styles.empty}>Aucun enregistrement</Text>
      ) : (
        batiments.map(b => (
          <View key={b.ID_batiment} style={styles.card}>
            {/* Image si présente */}
            {b.image_uri ? (
              <Image source={{ uri: b.image_uri }} style={styles.image} />
            ) : null}

            <Text style={styles.label}>Nom :</Text>
            <Text>{b.nom}</Text>
            <Text style={styles.label}>Adresse :</Text>
            <Text>{b.adresse}</Text>
            <Text style={styles.label}>Usage :</Text>
            <Text>{b.usage_principal}</Text>
            <Text style={styles.label}>Zone climatique :</Text>
            <Text>{b.zone_climatique}</Text>

            {/* Actions */}
            <View style={styles.buttonRow}>
              <Button title="Détails" onPress={() => navigation.navigate('Fiche Batiment', { id: b.ID_batiment })} />
              <Button title="Modifier" onPress={() => navigation.navigate('Modifier Batiment', { id: b.ID_batiment })} />
              <Button title="Supprimer" color="red" onPress={() => supprimerBatiment(b.ID_batiment)} />
            </View>

            {/* Liaisons avec autres entités (ex: parois, etc.) */}
            <View style={styles.linkedButtons}>
              <Button title="Parois" onPress={() => navigation.navigate('Parois', { id_batiment: b.ID_batiment })} />
              <Button title="Enveloppe" onPress={() => navigation.navigate('Enveloppe', { id_batiment: b.ID_batiment })} />
              <Button title="Fenêtres" onPress={() => navigation.navigate('Fenetres', { id_batiment: b.ID_batiment })} />
              {/* Ajoute ici d'autres boutons si besoin */}
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  empty: {
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 20,
  },
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
  },
  label: {
    fontWeight: 'bold',
  },
  image: {
    height: 150,
    width: '100%',
    resizeMode: 'cover',
    marginBottom: 10,
    borderRadius: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
    gap: 5,
  },
  linkedButtons: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    justifyContent: 'center',
  },
});
