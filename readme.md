# Création d'une API REST complète pour la gestion d'un système scolaire

---

## Sujet

Vous devez créer une **API REST complète** pour la gestion d'un système scolaire. Cette API permettra de gérer les étudiants, les cours et les inscriptions.

### Contexte

Une école souhaite numériser sa gestion. Vous devez développer une API REST qui permettra de :
- Gérer les étudiants de l'école
- Gérer les cours disponibles
- Gérer les inscriptions des étudiants aux cours

--- 

## Objectifs

1. Créer un projet Node.js + TypeScript + Express + Sequelize + MySQL depuis zéro
2. Modéliser la base de données avec Sequelize (3 modèles minimum)
3. Implémenter toutes les routes CRUD pour chaque ressource
4. Gérer les relations entre les modèles
5. Valider les données et gérer les erreurs
6. Tester l'API complète avec Postman/Thunder Client
7. Documenter le projet

---

## Spécifications fonctionnelles

### 1. Modèle **etudiant**

Un étudiant doit avoir :
- **id** : entier, auto-incrémenté, clé primaire
- **firstName** : chaîne (100 caractères), obligatoire
- **lastName** : chaîne (100 caractères), obligatoire
- **email** : chaîne (255 caractères), obligatoire, unique
- **dateOfBirth** : date, optionnel
- **etudiantNumber** : chaîne (20 caractères), obligatoire, unique (numéro d'étudiant)
- **createdAt** : date, auto-générée
- **updatedAt** : date, auto-générée

**Relations :**
- Un étudiant peut avoir plusieurs inscriptions (1-N)

### 2. Modèle **Cours**

Un cours doit avoir :
- **id** : entier, auto-incrémenté, clé primaire
- **code** : chaîne (20 caractères), obligatoire, unique (ex: "MATH101")
- **name** : chaîne (200 caractères), obligatoire (nom du cours)
- **description** : texte, optionnel
- **credits** : entier, obligatoire (nombre de crédits ECTS)
- **maxEtudiants** : entier, obligatoire (nombre maximum d'étudiants)
- **createdAt** : date, auto-générée
- **updatedAt** : date, auto-générée

**Relations :**
- Un cours peut avoir plusieurs inscriptions (1-N)

**Contraintes :**
- Le code du cours doit être unique

### 3. Modèle **inscription** 

Une inscription doit avoir :
- **id** : entier, auto-incrémenté, clé primaire
- **dateInscription** : date, obligatoire (date d'inscription)
- **note** : décimal (5,2), optionnel (note sur 20, null si pas encore noté)
- **etudiantId** : entier, obligatoire, clé étrangère vers `etudiants.id`
- **coursId** : entier, obligatoire, clé étrangère vers `cours.id`
- **createdAt** : date, auto-générée
- **updatedAt** : date, auto-générée

**Relations :**
- Une inscription appartient à un étudiant (N-1)
- Une inscription appartient à un cours (N-1)

**Contraintes :**
- Si un étudiant est supprimé, ses inscriptions doivent être supprimées (CASCADE)
- Si un cours est supprimé, ses inscriptions doivent être supprimées (CASCADE)
- Un étudiant ne peut pas s'inscrire deux fois au même cours (contrainte unique sur studentId + courseId)

**Règles métier :**
- Un étudiant ne peut pas s'inscrire à un cours si le nombre maximum d'étudiants est atteint
- La note doit être entre 0 et 20 si elle est fournie
- Lors de la création d'une inscription, vérifier que le cours n'est pas complet

---

## Spécifications techniques et structure du projet

### Structure du projet

Vous devez créer un projet avec la structure suivante :

```
gestion-etudiants-api/
├── database/
│   └── init.sql          # Script SQL pour créer les tables
├── src/
│   ├── config/
│   │   └── database.ts   # Configuration Sequelize
│   ├── models/
│   │   ├── Etudiant.ts
│   │   ├── Cours.ts
│   │   ├── Inscription.ts
│   │   └── index.ts      # Associations
│   ├── controllers/
│   │   ├── etudiantsController.ts
│   │   ├── coursController.ts
│   │   └── inscriptionsController.ts
│   ├── routes/
│   │   ├── etudiantsRoutes.ts
│   │   ├── coursRoutes.ts
│   │   └── inscriptionsRoutes.ts
│   └── index.ts          # Point d'entrée
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

### Routes à implémenter

#### **etudiants** (`/api/etudiants`)

| Méthode | URL | Description | Code HTTP |
|---------|-----|-------------|-----------|
| GET | `/api/etudiants` | Liste tous les étudiants | 200 |
| GET | `/api/etudiants/:id` | Récupère un étudiant par ID | 200 ou 404 |
| POST | `/api/etudiants` | Crée un nouvel étudiant | 201 |
| PUT | `/api/etudiants/:id` | Met à jour un étudiant | 200 ou 404 |
| DELETE | `/api/etudiants/:id` | Supprime un étudiant | 204 ou 404 |

#### **cours** (`/api/cours`)

| Méthode | URL | Description | Code HTTP |
|---------|-----|-------------|-----------|
| GET | `/api/cours` | Liste tous les cours | 200 |
| GET | `/api/cours/:id` | Récupère un cours par ID | 200 ou 404 |
| POST | `/api/cours` | Crée un nouveau cours | 201 |
| PUT | `/api/cours/:id` | Met à jour un cours | 200 ou 404 |
| DELETE | `/api/cours/:id` | Supprime un cours | 204 ou 404 |

**Bonus :** Route `GET /api/cours?available=true` pour filtrer les cours avec places disponibles

#### **inscriptions** (`/api/inscriptions`)

| Méthode | URL | Description | Code HTTP |
|---------|-----|-------------|-----------|
| GET | `/api/inscriptions` | Liste toutes les inscriptions | 200 |
| GET | `/api/inscriptions/:id` | Récupère une inscription par ID | 200 ou 404 |
| POST | `/api/inscriptions` | Crée une nouvelle inscription | 201 |
| PUT | `/api/inscriptions/:id` | Met à jour une inscription (note) | 200 ou 404 |
| DELETE | `/api/inscriptions/:id` | Supprime une inscription | 204 ou 404 |

**Bonus :** Route `GET /api/inscriptions?etudiantId=1` pour filtrer par étudiant

**Bon courage !**
