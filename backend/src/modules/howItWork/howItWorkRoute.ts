import express, { NextFunction, Request, Response } from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addHowItWorkController,
  deleteHowItWorkController,
  getAllHowItWorkController,
  getSingleHowItWorkController,
  updateHowItWorkController,
} from './howItWorkController';
import { fileUploader } from '../../utils/fileUploader';
const upload = fileUploader('howItWork').single('image');

Router.post(
  '/add',
  verifyPermission('howItWork', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  addHowItWorkController,
);
Router.get('/all', getAllHowItWorkController);
Router.get('/:id', getSingleHowItWorkController);
Router.patch(
  '/update/:id',
  verifyPermission('howItWork', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateHowItWorkController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('howItWork', 'delete'),
  deleteHowItWorkController,
);

export const howItWorkRoute = Router;
