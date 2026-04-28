import {
  addAboutService,
  getAboutService,
  updateAboutService,
} from './aboutService';
import { catchAsync } from '../../utils/catchAsync';

export const addAboutController = catchAsync(async (req, res) => {
  const result = await addAboutService(req.body);

  res.status(200).json({
    success: true,
    message: 'About add successfully',
    data: result,
  });
});

export const getAboutController = catchAsync(async (req, res) => {
  const result = await getAboutService();

  res.status(200).json({
    success: true,
    message: 'About get successfully',
    data: result,
  });
});

export const updateAboutController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await updateAboutService(req.body, id);

  res.status(200).json({
    success: true,
    message: 'About update successfully',
    data: result,
  });
});
