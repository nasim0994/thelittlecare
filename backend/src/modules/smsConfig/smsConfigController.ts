import { catchAsync } from '../../utils/catchAsync';
import {
  createSMSConfigService,
  getSMSConfigService,
  updateSMSConfigService,
} from './smsConfigService';

export const createSMSConfigController = catchAsync(async (req, res) => {
  const result = await createSMSConfigService(req.body);

  res.status(200).json({
    success: true,
    message: 'SMSConfig add successfully',
    data: result,
  });
});

export const getSMSConfigController = catchAsync(async (req, res) => {
  const result = await getSMSConfigService();

  res.status(200).json({
    success: true,
    message: 'SMSConfig get successfully',
    data: result,
  });
});

export const updateSMSConfigController = catchAsync(async (req, res) => {
  const result = await updateSMSConfigService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'SMSConfig update successfully',
    data: result,
  });
});
