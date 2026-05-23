import {Router} from 'express';
import { createProject, findAllProjects, updateProject, getProject } from '../controllers/projectsController';
import { protect } from '../controllers/authController';

const router = Router();

router
    .route('/')
    .get(protect, findAllProjects)
    .post(createProject)

router
    .route('/:id')
    .get(protect, getProject)
    .patch(updateProject)

module.exports = router;