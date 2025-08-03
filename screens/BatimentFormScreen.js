
// screens/BatimentFormScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import db from './src/database';

export default function BatimentFormScreen({ navigation }) {
  const [nom, setNom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [usage, setUsage] = useState('');
  const [zone, setZone] = useState('');
  const [imageUri, setImageUri] = useState(null);

  const choisirImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const enregistrer = () => {
    if (!nom || !adresse || !usage || !zone) {
      Alert.alert('Erreur', 'Tous les champs sont obligatoires.');
      return;
    }

    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO Batiments (nom, adresse, usage_principal, zone_climatique, image_uri) VALUES (?, ?, ?, ?, ?)',
        [nom, adresse, usage, zone, imageUri],
        (_, result) => {
          Alert.alert('Succès', 'Bâtiment ajouté.');
          navigation.goBack();
        },
        (_, error) => {
          console.error('Erreur insertion :', error);
          Alert.alert('Erreur', 'Impossible d’ajouter le bâtiment.');
        }
      );
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ajouter un bâtiment</Text>

      <TextInput placeholder="Nom" style={styles.input} value={nom} onChangeText={setNom} />
      <TextInput placeholder="Adresse" style={styles.input} value={adresse} onChangeText={setAdresse} />
      <TextInput placeholder="Usage principal" style={styles.input} value={usage} onChangeText={setUsage} />
      <TextInput placeholder="Zone climatique" style={styles.input} value={zone} onChangeText={setZone} />

      <Button title="Choisir une photo" onPress={choisirImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}

      <Button title="Enregistrer" onPress={enregistrer} />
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
