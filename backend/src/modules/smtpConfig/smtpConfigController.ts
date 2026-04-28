import { catchAsync } from '../../utils/catchAsync';
import {
  createSMTPConfigService,
  getSMTPConfigService,
  updateSMTPConfigService,
} from './smtpConfigService';

export const createSMTPConfigController = catchAsync(async (req, res) => {
  const result = await createSMTPConfigService(req.body);

  res.status(200).json({
    success: true,
    message: 'SMTPConfig add successfully',
    data: result,
  });
});

export const getSMTPConfigController = catchAsync(async (req, res) => {
  const result = await getSMTPConfigService();

  res.status(200).json({
    success: true,
    message: 'SMTPConfig get successfully',
    data: result,
  });
});

export const updateSMTPConfigController = catchAsync(async (req, res) => {
  const result = await updateSMTPConfigService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'SMTPConfig update successfully',
    data: result,
  });
});
