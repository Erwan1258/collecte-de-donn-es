import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('batiment.db');

export const initDatabase = () => {
  db.transaction(tx => {
    // Table Bâtiments
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Batiments (
        ID_batiment INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT,
        adresse TEXT,
        code_postal TEXT,
        annee_construction INTEGER,
        image_uri TEXT,
        surface_totale REAL,
        nb_etages INTEGER,
        zone_climatique TEXT,
        usage_principal TEXT
      );
    `);

    // Table Enveloppe
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Enveloppe (
        ID_enveloppe INTEGER PRIMARY KEY AUTOINCREMENT,
        ID_batiment INTEGER,
        FOREIGN KEY (ID_batiment) REFERENCES Batiments(ID_batiment)
      );
    `);

    // Table Equipement CVC
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Equipement_CVC (
        ID_equipement_CVC INTEGER PRIMARY KEY AUTOINCREMENT,
        type_installation TEXT,
        energie TEXT,
        puissance_kw REAL,
        ID_batiment INTEGER,
        FOREIGN KEY (ID_batiment) REFERENCES Batiments(ID_batiment)
      );
    `);

    // Table Eclairage
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Eclairage (
        ID_eclairage INTEGER PRIMARY KEY AUTOINCREMENT,
        type_eclairage TEXT,
        puissance_eclairage REAL,
        photo_lampe TEXT,
        ID_batiment INTEGER,
        FOREIGN KEY (ID_batiment) REFERENCES Batiments(ID_batiment)
      );
    `);

    // Table Source ENR
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Source_ENR (
        ID_ENR INTEGER PRIMARY KEY AUTOINCREMENT,
        presence_ENR TEXT,
        type_ENR TEXT,
        puissance_production REAL,
        ID_batiment INTEGER,
        FOREIGN KEY (ID_batiment) REFERENCES Batiments(ID_batiment)
      );
    `);

    // Table Parois
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Parois (
        ID_parois INTEGER PRIMARY KEY AUTOINCREMENT,
        materiaux TEXT,
        epaisseur REAL,
        isolant TEXT,
        longueur REAL,
        hauteur REAL,
        photo_mur TEXT,
        annee_construction INTEGER,
        commentaires TEXT,
        orientation TEXT,
        ID_enveloppe INTEGER,
        FOREIGN KEY (ID_enveloppe) REFERENCES Enveloppe(ID_enveloppe)
      );
    `);

    // Table Fenetres
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Fenetres (
        ID_fenetre INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        largeur REAL,
        hauteur REAL,
        u_value REAL,
        sw_factor REAL,
        menuiserie TEXT,
        type_vitrage TEXT,
        ID_parois INTEGER,
        FOREIGN KEY (ID_parois) REFERENCES Parois(ID_parois)
      );
    `);

    // Table Portes
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Portes (
        ID_porte INTEGER PRIMARY KEY AUTOINCREMENT,
        type_porte TEXT,
        presence_vitrage TEXT,
        longueur REAL,
        largeur REAL,
        menuiserie TEXT,
        pourcentage_vitrage REAL,
        type_vitrage TEXT,
        ID_parois INTEGER,
        FOREIGN KEY (ID_parois) REFERENCES Parois(ID_parois)
      );
    `);

    // Table Plancher Bas
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Plancher_bas (
        ID_plancher_bas INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        position TEXT,
        epaisseur REAL,
        isolant TEXT,
        epaisseur_isolant REAL,
        longueur REAL,
        largeur REAL,
        photo TEXT,
        commentaires TEXT,
        ID_enveloppe INTEGER,
        FOREIGN KEY (ID_enveloppe) REFERENCES Enveloppe(ID_enveloppe)
      );
    `);

    // Table Plancher Haut
    tx.executeSql(`
      CREATE TABLE IF NOT EXISTS Plancher_haut (
        ID_plancher_haut INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        epaisseur REAL,
        isolant TEXT,
        epaisseur_isolant REAL,
        longueur REAL,
        largeur REAL,
        commentaires TEXT,
        ID_enveloppe INTEGER,
        FOREIGN KEY (ID_enveloppe) REFERENCES Enveloppe(ID_enveloppe)
      );
    `);
  });
};

export default db;
