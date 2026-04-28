import express from 'express';
const Router = express.Router();
import { addLogo, getLogo, updateLogo } from './logoController';
import { fileUploader } from '../../utils/fileUploader';
import { verifyPermission } from '../../middlewares/verifyPermission';
const upload = fileUploader('logo').fields([
  { name: 'logo', maxCount: 1 },
  { name: 'logoLight', maxCount: 1 },
]);

Router.post('/add', verifyPermission('logo', 'create'), upload, addLogo);
Router.get('/', getLogo);
Router.patch(
  '/update/:id',
  verifyPermission('logo', 'update'),
  upload,
  updateLogo,
);

export const logoRoute = Router;
