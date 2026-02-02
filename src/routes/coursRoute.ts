import { Router } from 'express';
import { getCours, getCoursById, createCours, updateCours, deleteCours } from '../controller/coursController';

const router = Router();

router.get('/', getCours);
router.get('/:id', getCoursById);
router.post('/', createCours);
router.put('/:id', updateCours);
router.delete('/:id', deleteCours);

export default router;