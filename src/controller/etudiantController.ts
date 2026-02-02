import { Request, Response } from 'express';
import { Etudiant } from '../models';

const getEtudiants = async (_req: Request, res: Response) => {
    try {
        const etudiants = await Etudiant.findAll();
        res.status(200).json(etudiants);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch etudiants' });
    }
};

const getEtudiantById = async (req: Request, res: Response) => {
    try {
        const etudiant = await Etudiant.findByPk(req.params.id as string);
        if (!etudiant) {
            return res.status(404).json({ error: 'Etudiant not found' });
        }
        res.status(200).json(etudiant);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch etudiant' });
    }
};

const createEtudiant = async (req: Request, res: Response) => {
    try {
        const etudiant = await Etudiant.create(req.body);
        res.status(201).json(etudiant);
    } catch (error) {
        res.status(500).json({ error: 'Unable to create etudiant' });
    }
};

const updateEtudiant = async (req: Request, res: Response) => {
    try {
        const id = String(req.params.id);
        const [affectedRows] = await Etudiant.update(req.body, { where: { id } });
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Etudiant not found' });
        }
        const etudiant = await Etudiant.findByPk(id);
        res.status(200).json(etudiant);
    } catch (error) {
        res.status(500).json({ error: 'Unable to update etudiant' });
    }
};

const deleteEtudiant = async (req: Request, res: Response) => {
    try {
        const deleted = await Etudiant.destroy({ where: { id: String(req.params.id) } });
        if (deleted === 0) {
            return res.status(404).json({ error: 'Etudiant not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Unable to delete etudiant' });
    }
};

export { getEtudiants, getEtudiantById, createEtudiant, updateEtudiant, deleteEtudiant };