import { Router } from 'express';

import {
    getAllMatchesController,
    getMatchByIdController,
    createMatchController,
    updateMatchController,
    deleteMatchController
} from '../controllers/matchController.js';

import validateId from '../middleware/validateId.js';

const router = Router();

// GET all matches
router.get('/', getAllMatchesController);

// GET match by ID
router.get('/:id', validateId, getMatchByIdController);

// POST create match
router.post('/', createMatchController);

// PUT update match
router.put('/:id', validateId, updateMatchController);

// DELETE match
router.delete('/:id', validateId, deleteMatchController);

export default router;