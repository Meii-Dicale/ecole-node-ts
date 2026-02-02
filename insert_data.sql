-- Script SQL d'insertion de données pour la base de données de gestion d'école
-- Compatible avec PostgreSQL et DBeaver

-- ============================================
-- INSERTION DES ÉTUDIANTS
-- ============================================

INSERT INTO "Etudiants" ("firstName", "lastName", "email", "dateOfBirth", "etudiantNumber", "createdAt", "updatedAt")
VALUES
    ('Jean', 'Dupont', 'jean.dupont@email.com', '2000-05-15', 'ETU001', NOW(), NOW()),
    ('Marie', 'Martin', 'marie.martin@email.com', '2001-03-22', 'ETU002', NOW(), NOW()),
    ('Pierre', 'Bernard', 'pierre.bernard@email.com', '1999-11-08', 'ETU003', NOW(), NOW()),
    ('Sophie', 'Dubois', 'sophie.dubois@email.com', '2000-07-30', 'ETU004', NOW(), NOW()),
    ('Lucas', 'Moreau', 'lucas.moreau@email.com', '2001-01-12', 'ETU005', NOW(), NOW()),
    ('Emma', 'Laurent', 'emma.laurent@email.com', '2000-09-18', 'ETU006', NOW(), NOW()),
    ('Thomas', 'Simon', 'thomas.simon@email.com', '1999-12-25', 'ETU007', NOW(), NOW()),
    ('Léa', 'Michel', 'lea.michel@email.com', '2001-04-05', 'ETU008', NOW(), NOW()),
    ('Hugo', 'Garcia', 'hugo.garcia@email.com', '2000-08-14', 'ETU009', NOW(), NOW()),
    ('Chloé', 'Roux', 'chloe.roux@email.com', '2001-06-20', 'ETU010', NOW(), NOW());

-- ============================================
-- INSERTION DES COURS
-- ============================================

INSERT INTO "Cours" ("code", "name", "description", "credits", "maxEtudiants", "createdAt", "updatedAt")
VALUES
    ('MATH101', 'Mathématiques Fondamentales', 'Introduction aux concepts de base des mathématiques : algèbre, géométrie et analyse', 6, 30, NOW(), NOW()),
    ('INFO201', 'Programmation Orientée Objet', 'Apprentissage des concepts de la programmation orientée objet avec Java et TypeScript', 5, 25, NOW(), NOW()),
    ('BDD301', 'Bases de Données', 'Conception et gestion de bases de données relationnelles avec PostgreSQL', 4, 20, NOW(), NOW()),
    ('WEB202', 'Développement Web', 'Création d''applications web modernes avec HTML, CSS, JavaScript et frameworks', 5, 28, NOW(), NOW()),
    ('ALGO102', 'Algorithmique et Structures de Données', 'Étude des algorithmes classiques et structures de données fondamentales', 6, 25, NOW(), NOW()),
    ('RESEAU401', 'Réseaux et Communication', 'Principes des réseaux informatiques et protocoles de communication', 4, 22, NOW(), NOW()),
    ('SECU501', 'Sécurité Informatique', 'Introduction à la sécurité des systèmes d''information et protection des données', 3, 18, NOW(), NOW()),
    ('PROJ601', 'Gestion de Projet', 'Méthodologies de gestion de projet et outils collaboratifs', 3, 30, NOW(), NOW());

-- ============================================
-- INSERTION DES INSCRIPTIONS
-- ============================================
-- Note: Les IDs des étudiants et des cours doivent correspondre aux données insérées ci-dessus
-- Si vous avez des auto-increment, ajustez les IDs en conséquence

INSERT INTO "Inscriptions" ("dateInscription", "note", "etudiantId", "coursId", "createdAt", "updatedAt")
VALUES
    -- Inscriptions pour Jean Dupont (ID: 1)
    ('2024-01-15', 15.5, 1, 1, NOW(), NOW()),
    ('2024-01-15', 18.0, 1, 2, NOW(), NOW()),
    ('2024-01-16', 16.5, 1, 3, NOW(), NOW()),
    
    -- Inscriptions pour Marie Martin (ID: 2)
    ('2024-01-15', 17.5, 2, 1, NOW(), NOW()),
    ('2024-01-15', 19.0, 2, 4, NOW(), NOW()),
    ('2024-01-16', 14.0, 2, 5, NOW(), NOW()),
    
    -- Inscriptions pour Pierre Bernard (ID: 3)
    ('2024-01-15', 12.5, 3, 2, NOW(), NOW()),
    ('2024-01-15', 15.0, 3, 3, NOW(), NOW()),
    ('2024-01-16', 13.5, 3, 6, NOW(), NOW()),
    
    -- Inscriptions pour Sophie Dubois (ID: 4)
    ('2024-01-15', 20.0, 4, 1, NOW(), NOW()),
    ('2024-01-15', 18.5, 4, 2, NOW(), NOW()),
    ('2024-01-16', 19.0, 4, 4, NOW(), NOW()),
    ('2024-01-16', 17.0, 4, 5, NOW(), NOW()),
    
    -- Inscriptions pour Lucas Moreau (ID: 5)
    ('2024-01-15', 14.5, 5, 3, NOW(), NOW()),
    ('2024-01-15', 16.0, 5, 4, NOW(), NOW()),
    ('2024-01-16', 15.5, 5, 6, NOW(), NOW()),
    
    -- Inscriptions pour Emma Laurent (ID: 6)
    ('2024-01-15', 18.5, 6, 1, NOW(), NOW()),
    ('2024-01-15', 17.0, 6, 5, NOW(), NOW()),
    ('2024-01-16', 16.5, 6, 7, NOW(), NOW()),
    
    -- Inscriptions pour Thomas Simon (ID: 7)
    ('2024-01-15', 13.0, 7, 2, NOW(), NOW()),
    ('2024-01-15', 14.5, 7, 6, NOW(), NOW()),
    ('2024-01-16', 12.0, 7, 7, NOW(), NOW()),
    
    -- Inscriptions pour Léa Michel (ID: 8)
    ('2024-01-15', 19.5, 8, 1, NOW(), NOW()),
    ('2024-01-15', 18.0, 8, 3, NOW(), NOW()),
    ('2024-01-16', 20.0, 8, 4, NOW(), NOW()),
    ('2024-01-16', 19.0, 8, 5, NOW(), NOW()),
    
    -- Inscriptions pour Hugo Garcia (ID: 9)
    ('2024-01-15', 15.0, 9, 2, NOW(), NOW()),
    ('2024-01-15', 16.5, 9, 3, NOW(), NOW()),
    ('2024-01-16', 14.0, 9, 6, NOW(), NOW()),
    
    -- Inscriptions pour Chloé Roux (ID: 10)
    ('2024-01-15', 17.5, 10, 1, NOW(), NOW()),
    ('2024-01-15', 18.5, 10, 4, NOW(), NOW()),
    ('2024-01-16', 17.0, 10, 5, NOW(), NOW()),
    ('2024-01-16', 16.0, 10, 7, NOW(), NOW());

-- ============================================
-- VÉRIFICATION DES DONNÉES INSÉRÉES
-- ============================================

-- Afficher le nombre d'étudiants
SELECT COUNT(*) as nombre_etudiants FROM "Etudiants";

-- Afficher le nombre de cours
SELECT COUNT(*) as nombre_cours FROM "Cours";

-- Afficher le nombre d'inscriptions
SELECT COUNT(*) as nombre_inscriptions FROM "Inscriptions";

-- Afficher les inscriptions avec les noms des étudiants et des cours
SELECT 
    e."firstName" || ' ' || e."lastName" as etudiant,
    c."code" || ' - ' || c."name" as cours,
    i."dateInscription",
    i."note"
FROM "Inscriptions" i
JOIN "Etudiants" e ON i."etudiantId" = e.id
JOIN "Cours" c ON i."coursId" = c.id
ORDER BY e."lastName", c."code";
