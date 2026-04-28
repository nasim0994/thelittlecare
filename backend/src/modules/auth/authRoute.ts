import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { loginValidation } from './authValidation';
import { loginUserController, refreshTokenController } from './authController';

Router.post('/login', verifyValidate(loginValidation), loginUserController);
Router.post('/refresh-token', refreshTokenController);

export const authRoute = Router;
