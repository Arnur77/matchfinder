import { Router } from 'express';

import {
    getAllMatches,
    getMatchById,
    createMatch,
    updateMatch,
    deleteMatch
} from '../controllers/matchController.js';

import validateId from '../middleware/validateId.js';

const router = Router();

// GET all matches
router.get('/', getAllMatches);

// GET one match
router.get('/:id', validateId, getMatchById);

// CREATE match
router.post('/', createMatch);

// UPDATE match
router.put('/:id', validateId, updateMatch);

// DELETE match
router.delete('/:id', validateId, deleteMatch);

export default router;