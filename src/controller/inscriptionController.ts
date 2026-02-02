import { Request, Response } from 'express';
import { Inscription, Cours, Etudiant } from '../models';

const getInscriptions = async (req: Request, res: Response) => {
    try {
        const { etudiantId } = req.query;
        const where: any = {};
        
        if (etudiantId) {
            where.etudiantId = etudiantId;
        }
        
        const inscriptions = await Inscription.findAll({ where });
        res.status(200).json(inscriptions);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch inscriptions' });
    }
};
const getInscriptionById = async (req: Request, res: Response) => {
    try {
        const inscription = await Inscription.findByPk(req.params.id as string);
        if (!inscription) {
            return res.status(404).json({ error: 'Inscription not found' });
        }
        res.status(200).json(inscription);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch inscription' });
    }
};
const createInscription = async (req: Request, res: Response) => {
    try {
        const { etudiantId, coursId, note, dateInscription } = req.body;

        // Vérifier que l'étudiant existe
        const etudiant = await Etudiant.findByPk(etudiantId);
        if (!etudiant) {
            return res.status(404).json({ error: 'Etudiant not found' });
        }

        // Vérifier que le cours existe
        const cours = await Cours.findByPk(coursId);
        if (!cours) {
            return res.status(404).json({ error: 'Cours not found' });
        }

        // Vérifier si l'étudiant est déjà inscrit à ce cours (doublon)
        const existingInscription = await Inscription.findOne({
            where: {
                etudiantId,
                coursId
            }
        });
        if (existingInscription) {
            return res.status(400).json({ error: 'L\'étudiant est déjà inscrit à ce cours' });
        }

        // Vérifier que le cours n'est pas complet
        const inscriptionsCount = await Inscription.count({
            where: { coursId }
        });
        const coursData = cours.get({ plain: true }) as any;
        if (inscriptionsCount >= coursData.maxEtudiants) {
            return res.status(400).json({ error: 'Le cours est complet' });
        }

        // Valider la note si elle est fournie (entre 0 et 20)
        if (note !== undefined && note !== null) {
            const noteValue = parseFloat(note);
            if (isNaN(noteValue) || noteValue < 0 || noteValue > 20) {
                return res.status(400).json({ error: 'La note doit être entre 0 et 20' });
            }
        }

        const inscription = await Inscription.create({
            etudiantId,
            coursId,
            note: note !== undefined && note !== null ? parseFloat(note) : null,
            dateInscription: dateInscription || new Date()
        });
        res.status(201).json(inscription);
    } catch (error) {
        res.status(500).json({ error: 'Unable to create inscription' });
    }
};
const updateInscription = async (req: Request, res: Response) => {
    try {
        const { note } = req.body;

        // Valider la note si elle est fournie (entre 0 et 20)
        if (note !== undefined && note !== null) {
            const noteValue = parseFloat(note);
            if (isNaN(noteValue) || noteValue < 0 || noteValue > 20) {
                return res.status(400).json({ error: 'La note doit être entre 0 et 20' });
            }
        }

        const id = String(req.params.id);
        const [affectedRows] = await Inscription.update(
            { note: note !== undefined && note !== null ? parseFloat(note) : null },
            { where: { id } }
        );
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Inscription not found' });
        }
        const inscription = await Inscription.findByPk(id);
        res.status(200).json(inscription);
    } catch (error) {
        res.status(500).json({ error: 'Unable to update inscription' });
    }
};
const deleteInscription = async (req: Request, res: Response) => {  
    try {
        const deleted = await Inscription.destroy({ where: { id: String(req.params.id) } });
        if (deleted === 0) {
            return res.status(404).json({ error: 'Inscription not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Unable to delete inscription' });
    }
};
export { getInscriptions, getInscriptionById, createInscription, updateInscription, deleteInscription };