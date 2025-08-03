// screens/ParoisScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';
import db from './src/database';

import ImagePickerComponent from '../components/ImagePickerComponent';

export default function ParoisScreen() {
  const [materiaux, setMateriaux] = useState('');
  const [epaisseur, setEpaisseur] = useState('');
  const [isolant, setIsolant] = useState('');
  const [longueur, setLongueur] = useState('');
  const [hauteur, setHauteur] = useState('');
  const [photoMur, setPhotoMur] = useState(null);
  const [annee, setAnnee] = useState('');
  const [commentaires, setCommentaires] = useState('');
  const [orientation, setOrientation] = useState('');
  const [idEnveloppe, setIdEnveloppe] = useState('');

  const handleSave = () => {
    if (!materiaux || !epaisseur || !longueur || !hauteur || !idEnveloppe) {
      Alert.alert('Erreur', 'Veuillez remplir les champs obligatoires.');
      return;
    }

    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO Parois (materiaux, epaisseur, isolant, longueur, hauteur, photo_mur, annee_construction, commentaires, orientation, ID_enveloppe)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          materiaux,
          parseFloat(epaisseur),
          isolant,
          parseFloat(longueur),
          parseFloat(hauteur),
          photoMur,
          parseInt(annee) || null,
          commentaires,
          orientation,
          parseInt(idEnveloppe)
        ],
        (_, result) => {
          Alert.alert('Succès', 'Parois enregistrée avec succès !');
          clearFields();
        },
        (_, error) => {
          console.error(error);
          Alert.alert('Erreur', "Impossible d'enregistrer.");

        }
      );
    });
  };

  const clearFields = () => {
    setMateriaux('');
    setEpaisseur('');
    setIsolant('');
    setLongueur('');
    setHauteur('');
    setPhotoMur(null);
    setAnnee('');
    setCommentaires('');
    setOrientation('');
    setIdEnveloppe('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Saisie Parois</Text>

      <TextInput placeholder="Matériaux" value={materiaux} onChangeText={setMateriaux} style={styles.input} />
      <TextInput placeholder="Épaisseur (m)" value={epaisseur} onChangeText={setEpaisseur} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Isolant" value={isolant} onChangeText={setIsolant} style={styles.input} />
      <TextInput placeholder="Longueur (m)" value={longueur} onChangeText={setLongueur} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Hauteur (m)" value={hauteur} onChangeText={setHauteur} keyboardType="numeric" style={styles.input} />

      <ImagePickerComponent onImageSelected={(uri) => setPhotoMur(uri)} />

      <TextInput placeholder="Année de construction" value={annee} onChangeText={setAnnee} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Commentaires" value={commentaires} onChangeText={setCommentaires} style={styles.input} />
      <TextInput placeholder="Orientation" value={orientation} onChangeText={setOrientation} style={styles.input} />
      <TextInput placeholder="ID Enveloppe" value={idEnveloppe} onChangeText={setIdEnveloppe} keyboardType="numeric" style={styles.input} />

      <Button title="Enregistrer" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
});
