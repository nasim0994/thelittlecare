import express from 'express';
import {
  addReviewController,
  deleteReviewController,
  getAllReviewController,
  updateReviewController,
} from './reviewController';
const Router = express.Router();

Router.post('/add', addReviewController);
Router.get('/all', getAllReviewController);
Router.delete('/delete/:id', deleteReviewController);
Router.patch('/update/:id', updateReviewController);

export const reviewRoute = Router;
