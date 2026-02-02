import express from 'express';
import { sequelize } from './config/bdd';
import etudiantRoutes from './routes/etudiantRoute';
import coursRoutes from './routes/coursRoute';
import inscriptionRoutes from './routes/inscriptionRoute';

const app = express();
const PORT = 3000

app.use(express.json());

// Routes
app.use('/api/etudiants', etudiantRoutes);
app.use('/api/cours', coursRoutes);
app.use('/api/inscriptions', inscriptionRoutes);
// fonction async de demarrage du serveur
async function start(): Promise<void> {
    try {
        // authentification bdd
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        // check connection bdd 
        await sequelize.sync({alter: true});
        console.log('Database & tables created!');
        // demarrage du serveur
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to start the server:', error);
        process.exit(1);
    }
}

start();
