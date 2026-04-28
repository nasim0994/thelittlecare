import express from 'express';
const Router = express.Router();
import { addFavicon, getFavicon, updateFavicon } from './faviconController';
import { fileUploader } from '../../utils/fileUploader';
import { verifyPermission } from '../../middlewares/verifyPermission';
const upload = fileUploader('favicon').single('image');

Router.post('/add', verifyPermission('favicon', 'create'), upload, addFavicon);
Router.get('/', getFavicon);
Router.patch(
  '/update/:id',
  verifyPermission('favicon', 'update'),
  upload,
  updateFavicon,
);

export const faviconRoute = Router;
