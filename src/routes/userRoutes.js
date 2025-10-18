import express from 'express';
import { getAllUsers, 
         createUser, 
         getUserById, 
         updateUser, 
         deleteUser
         } from '../controllers/userController.js';
import { validateUser } from '../middlewares/inputValidator.js';


const router = express.Router();
 
router.get('/user', getAllUsers);
router.post('/user', validateUser, createUser);
router.get('/user/:id', getUserById);
router.put('/user/:id', updateUser);
router.delete('/user/:id', deleteUser);


export default router;