import { Router } from 'express';
import { getInscriptions, getInscriptionById, createInscription, updateInscription, deleteInscription } from '../controller/inscriptionController';

const router = Router();

router.get('/', getInscriptions);
router.get('/:id', getInscriptionById);
router.post('/', createInscription);
router.put('/:id', updateInscription);
router.delete('/:id', deleteInscription);

export default router;