import {
  addCourierConfigService,
  getCourierConfigService,
  updateCourierConfigService,
} from './courierConfigService';
import { catchAsync } from '../../utils/catchAsync';

export const addCourierConfigController = catchAsync(async (req, res) => {
  const result = await addCourierConfigService(req.body);

  res.status(200).json({
    success: true,
    message: 'CourierConfig add successfully',
    data: result,
  });
});

export const getCourierConfigController = catchAsync(async (req, res) => {
  const result = await getCourierConfigService();

  res.status(200).json({
    success: true,
    message: 'CourierConfig get successfully',
    data: result,
  });
});

export const updateCourierConfigController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await updateCourierConfigService(req.body, id);

  res.status(200).json({
    success: true,
    message: 'CourierConfig update successfully',
    data: result,
  });
});
