import { sequelize } from '../config/bdd';
import Etudiant from './etudiant';
import Cours from './cours';
import Inscription from './inscription';

Etudiant.hasMany(Inscription, { foreignKey: 'etudiantId', as: 'inscriptions', onDelete: 'CASCADE' });
Inscription.belongsTo(Etudiant, { foreignKey: 'etudiantId', as: 'etudiant' });
Cours.hasMany(Inscription, { foreignKey: 'coursId', as: 'inscriptions', onDelete: 'CASCADE' });
Inscription.belongsTo(Cours, { foreignKey: 'coursId', as: 'cours' });


export { sequelize, Etudiant, Cours, Inscription };

