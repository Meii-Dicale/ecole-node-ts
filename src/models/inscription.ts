import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bdd';

const Inscription = sequelize.define('Inscription', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    dateInscription: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    note: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
    },
    etudiantId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    coursId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
}, {
    indexes: [
        {
            unique: true,
            fields: ['etudiantId', 'coursId']
        }
    ]
});

export default Inscription;