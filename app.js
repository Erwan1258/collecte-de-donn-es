// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import BatimentFormScreen from './screens/BatimentFormScreen';
import EnveloppeScreen from './screens/EnveloppeScreen';
import EquipementCVCscreen from './screens/EquipementCVCscreen';
//import EclairageScreen from './screens/EclairageScreen';
import SourceENRScreen from './screens/SourceENRScreen';
import ParoisScreen from './screens/ParoisScreen';
import FenetresScreen from './screens/FenetresScreen';
import PortesScreen from './screens/PortesScreen';
import PlancherBasScreen from './screens/PlancherBasScreen';
//import PlancherHautScreen from './screens/PlancherHautScreen';
import ModifierBatimentScreen from './screens/ModifierBatimentScreen'; 
import VisualisationScreen from './screens/VisualisationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Ajouter Bâtiment" component={BatimentFormScreen} />
        <Stack.Screen name="Enveloppe" component={EnveloppeScreen} />
        <Stack.Screen name="Équipement CVC" component={EquipementCVCscreen} />
        <Stack.Screen name="Éclairage" component={EclairageScreen} />
        <Stack.Screen name="Source ENR" component={SourceENRScreen} />
        <Stack.Screen name="Parois" component={ParoisScreen} />
        <Stack.Screen name="Fenetres" component={FenetresScreen} />
        <Stack.Screen name="Portes" component={PortesScreen} />
        <Stack.Screen name="Plancher Bas" component={PlancherBasScreen} />
        <Stack.Screen name="Plancher Haut" component={PlancherHautScreen} />
        <Stack.Screen name="Visualisation" component={VisualisationScreen} />
        <Stack.Screen name="Modifier Batiment" component={ModifierBatimentScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
 