import express from 'express'
import { createUser, loginUser } from '../controllers/userController.js';
import { googleAuth } from '../controllers/googleauth.js';

const router = express.Router();

router.post("/signup",createUser);

router.post("/login", loginUser);

router.post('/google-auth', googleAuth);

export default router;