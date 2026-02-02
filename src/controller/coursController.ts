import { Request, Response } from 'express';
import { Cours, Inscription } from '../models';

const getCours = async (req: Request, res: Response) => {
    try {
        const { available } = req.query;
        let cours;
        
        if (available === 'true') {
            // Filtrer les cours avec places disponibles
            const allCours = await Cours.findAll({
                include: [{
                    model: Inscription,
                    as: 'inscriptions',
                    required: false
                }]
            });
            
            cours = allCours.filter(c => {
                const inscriptions = c.get('inscriptions') as any[] | undefined;
                const inscriptionsCount = inscriptions?.length || 0;
                const coursData = c.get({ plain: true }) as any;
                return inscriptionsCount < coursData.maxEtudiants;
            });
        } else {
            cours = await Cours.findAll();
        }
        res.status(200).json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch cours' });
    }
};

const getCoursById = async (req: Request, res: Response) => {
    try {
        const cours = await Cours.findByPk(req.params.id as string);
        if (!cours) {
            return res.status(404).json({ error: 'Cours not found' });
        }
        res.status(200).json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch cours' });
    }
};

const createCours = async (req: Request, res: Response) => {
    try {
        const cours = await Cours.create(req.body);
        res.status(201).json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Unable to create cours' });
    }
};

const updateCours = async (req: Request, res: Response) => {
    try {
        const id = String(req.params.id);
        const [affectedRows] = await Cours.update(req.body, { where: { id } });
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Cours not found' });
        }
        const cours = await Cours.findByPk(id);
        res.status(200).json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Unable to update cours' });
    }
};

const deleteCours = async (req: Request, res: Response) => {
    try {
        const deleted = await Cours.destroy({ where: { id: String(req.params.id) } });
        if (deleted === 0) {
            return res.status(404).json({ error: 'Cours not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Unable to delete cours' });
    }
};

export { getCours, getCoursById, createCours, updateCours, deleteCours };