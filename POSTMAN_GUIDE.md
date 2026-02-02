# Guide d'utilisation de la collection Postman

Ce guide vous explique comment utiliser la collection Postman pour tester votre API de gestion d'école.

## 📋 Prérequis

1. **Postman installé** : Téléchargez Postman depuis [postman.com](https://www.postman.com/downloads/)
2. **Serveur API démarré** : Assurez-vous que votre serveur Node.js/Express est en cours d'exécution sur le port 3000
3. **Base de données configurée** : Votre base de données PostgreSQL doit être accessible et les tables créées

## 🚀 Installation

### Étape 1 : Importer la collection

1. Ouvrez Postman
2. Cliquez sur **Import** (en haut à gauche)
3. Sélectionnez le fichier `Gestion_Ecole_API.postman_collection.json`
4. La collection "Gestion École API" apparaîtra dans votre workspace

### Étape 2 : Importer l'environnement (optionnel mais recommandé)

1. Cliquez sur **Import** à nouveau
2. Sélectionnez le fichier `Gestion_Ecole_Environment.postman_environment.json`
3. Sélectionnez l'environnement "Gestion École - Local" dans le menu déroulant en haut à droite

### Étape 3 : Vérifier la configuration

1. Assurez-vous que l'environnement "Gestion École - Local" est sélectionné
2. Vérifiez que la variable `base_url` est définie sur `http://localhost:3000`
3. Si votre serveur tourne sur un autre port, modifiez la variable `base_url`

## 📚 Structure de la collection

La collection est organisée en 3 dossiers principaux :

### 1. Étudiants
- **GET** - Liste tous les étudiants
- **GET** - Récupérer un étudiant par ID
- **POST** - Créer un nouvel étudiant
- **PUT** - Mettre à jour un étudiant
- **DELETE** - Supprimer un étudiant
- **GET** - Erreur 404 étudiant inexistant (test d'erreur)

### 2. Cours
- **GET** - Liste tous les cours
- **GET** - Liste cours disponibles (avec paramètre `available=true`)
- **GET** - Récupérer un cours par ID
- **POST** - Créer un nouveau cours
- **PUT** - Mettre à jour un cours
- **DELETE** - Supprimer un cours

### 3. Inscriptions
- **GET** - Liste toutes les inscriptions
- **GET** - Inscriptions par étudiant (avec paramètre `etudiantId`)
- **GET** - Récupérer une inscription par ID
- **POST** - Créer une nouvelle inscription
- **PUT** - Mettre à jour une inscription (ajouter/modifier note)
- **DELETE** - Supprimer une inscription
- **POST** - Erreur: Inscription doublon (test d'erreur)
- **POST** - Erreur: Note invalide > 20 (test d'erreur)
- **POST** - Erreur: Étudiant inexistant (test d'erreur)
- **POST** - Erreur: Cours inexistant (test d'erreur)

## 🧪 Tests automatisés

Chaque requête contient des tests automatisés qui vérifient :
- ✅ Le code de statut HTTP
- ✅ La structure de la réponse JSON
- ✅ La présence des champs requis
- ✅ La validité des données retournées

Les tests s'exécutent automatiquement après chaque requête. Vous pouvez voir les résultats dans l'onglet **Test Results** en bas de l'écran.

### Variables automatiques

Certaines requêtes sauvegardent automatiquement des IDs dans les variables d'environnement :
- `etudiant_id` : Sauvegardé après la création d'un étudiant
- `cours_id` : Sauvegardé après la création d'un cours
- `inscription_id` : Sauvegardé après la création d'une inscription

Ces variables sont ensuite utilisées dans les requêtes suivantes (GET, PUT, DELETE).

## 🎯 Ordre d'exécution recommandé

Pour tester l'API de manière cohérente, suivez cet ordre :

1. **Créer des données de base** :
   - POST - Créer un nouvel étudiant
   - POST - Créer un nouveau cours

2. **Tester les lectures** :
   - GET - Liste tous les étudiants
   - GET - Liste tous les cours
   - GET - Récupérer un étudiant par ID
   - GET - Récupérer un cours par ID

3. **Tester les inscriptions** :
   - POST - Créer une nouvelle inscription
   - GET - Liste toutes les inscriptions
   - GET - Inscriptions par étudiant
   - PUT - Mettre à jour une inscription (ajouter une note)

4. **Tester les mises à jour** :
   - PUT - Mettre à jour un étudiant
   - PUT - Mettre à jour un cours

5. **Tester les erreurs** :
   - GET - Erreur 404 étudiant inexistant
   - POST - Erreur: Inscription doublon
   - POST - Erreur: Note invalide > 20
   - POST - Erreur: Étudiant inexistant
   - POST - Erreur: Cours inexistant

6. **Nettoyer (optionnel)** :
   - DELETE - Supprimer une inscription
   - DELETE - Supprimer un cours
   - DELETE - Supprimer un étudiant

## 🏃 Exécuter tous les tests

Pour exécuter tous les tests de la collection en une seule fois :

1. Cliquez sur la collection "Gestion École API"
2. Cliquez sur **Run** (ou utilisez le raccourci `Ctrl+R` / `Cmd+R`)
3. La fenêtre "Collection Runner" s'ouvre
4. Cliquez sur **Run Gestion École API**
5. Tous les tests s'exécutent automatiquement et vous verrez un résumé des résultats

## 🔧 Personnalisation

### Modifier l'URL de base

Si votre API tourne sur un autre port ou une autre URL :
1. Sélectionnez l'environnement "Gestion École - Local"
2. Modifiez la variable `base_url`
3. Toutes les requêtes utiliseront automatiquement la nouvelle URL

### Ajouter vos propres tests

Vous pouvez ajouter des tests personnalisés dans l'onglet **Tests** de chaque requête. Utilisez la syntaxe JavaScript avec les assertions de Postman :

```javascript
pm.test("Mon test personnalisé", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.monChamp).to.eql('valeur attendue');
});
```

## 📝 Exemples de données

### Créer un étudiant
```json
{
    "firstName": "Jean",
    "lastName": "Dupont",
    "email": "jean.dupont@email.com",
    "dateOfBirth": "2000-05-15",
    "etudiantNumber": "ETU001"
}
```

### Créer un cours
```json
{
    "code": "MATH101",
    "name": "Mathématiques Fondamentales",
    "description": "Introduction aux concepts de base",
    "credits": 6,
    "maxEtudiants": 30
}
```

### Créer une inscription
```json
{
    "etudiantId": 1,
    "coursId": 1,
    "dateInscription": "2024-01-20",
    "note": null
}
```

## ❓ Dépannage

### Les tests échouent
- Vérifiez que votre serveur est bien démarré
- Vérifiez que la variable `base_url` est correcte
- Vérifiez que la base de données est accessible

### Erreur 404
- Assurez-vous que les IDs utilisés existent dans votre base de données
- Exécutez d'abord les requêtes POST pour créer des données

### Erreur de connexion
- Vérifiez que le serveur écoute sur le port 3000
- Vérifiez votre configuration réseau/firewall

## 📞 Support

Si vous rencontrez des problèmes :
1. Vérifiez les logs de votre serveur Node.js
2. Vérifiez les logs de votre base de données PostgreSQL
3. Consultez la documentation de l'API dans le fichier `readme.md`
