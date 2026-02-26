import express from 'express';
import {create,deleteUser,getAllUsers, getUserById, updateUser} from '../controller/userController.js';
import passport from '../controller/auth.js';
const app=express();
app.use(passport.initialize());
const localAuthMiddleware=passport.authenticate('local',{session:false});
const route=express.Router();

route.post('/user',create);
route.get('/users',getAllUsers);
route.get('/users/:id',getUserById);
route.put('/update/:id',updateUser);
route.delete('/delete/:id',localAuthMiddleware,deleteUser);

export default route;