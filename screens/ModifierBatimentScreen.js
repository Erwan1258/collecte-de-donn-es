// screens/ModifierBatimentScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import db from './src/database';

export default function ModifierBatimentScreen({ route, navigation }) {
  const { id } = route.params;
  const [nom, setNom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [usage, setUsage] = useState('');
  const [zone, setZone] = useState('');
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Batiments WHERE ID_batiment = ?',
        [id],
        (_, { rows }) => {
          const bat = rows._array[0];
          if (bat) {
            setNom(bat.nom);
            setAdresse(bat.adresse);
            setUsage(bat.usage_principal);
            setZone(bat.zone_climatique);
            setImageUri(bat.image_uri);
          }
        },
        (_, error) => console.error('Erreur chargement :', error)
      );
    });
  }, [id]);

  const choisirImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const enregistrerModif = () => {
    if (!nom || !adresse || !usage || !zone) {
      Alert.alert('Erreur', 'Tous les champs sont requis.');
      return;
    }

    db.transaction(tx => {
      tx.executeSql(
        `UPDATE Batiments 
         SET nom = ?, adresse = ?, usage_principal = ?, zone_climatique = ?, image_uri = ?
         WHERE ID_batiment = ?`,
        [nom, adresse, usage, zone, imageUri, id],
        () => {
          Alert.alert('Modifié', 'Bâtiment mis à jour.');
          navigation.goBack();
        },
        (_, error) => {
          console.error('Erreur modification :', error);
          Alert.alert('Erreur', 'Échec de la modification.');
        }
      );
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modifier le bâtiment</Text>

      <TextInput placeholder="Nom" style={styles.input} value={nom} onChangeText={setNom} />
      <TextInput placeholder="Adresse" style={styles.input} value={adresse} onChangeText={setAdresse} />
      <TextInput placeholder="Usage principal" style={styles.input} value={usage} onChangeText={setUsage} />
      <TextInput placeholder="Zone climatique" style={styles.input} value={zone} onChangeText={setZone} />

      <Button title="Changer la photo" onPress={choisirImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}

      <Button title="Enregistrer les modifications" onPress={enregistrerModif} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
  },
  image: {
    marginTop: 10,
    height: 150,
    borderRadius: 10,
    resizeMode: 'cover',
  },
});
