import { Router } from 'express';
import { getEtudiants, getEtudiantById, createEtudiant, updateEtudiant, deleteEtudiant } from '../controller/etudiantController';

const router = Router();

router.get('/', getEtudiants);
router.get('/:id', getEtudiantById);
router.post('/', createEtudiant);
router.put('/:id', updateEtudiant);
router.delete('/:id', deleteEtudiant);

export default router;