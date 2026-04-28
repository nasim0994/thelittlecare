import { catchAsync } from '../../utils/catchAsync';
import { sendPathaoService, sendSteadfastService } from './courierService';

export const sendSteadfastController = catchAsync(async (req, res) => {
  const result = await sendSteadfastService(req.body);

  res.status(200).json({
    success: true,
    message: 'sent success to Steadfast',
    data: result,
  });
});

export const sendPathaoController = catchAsync(async (req, res) => {
  const result = await sendPathaoService(req.body);

  res.status(200).json({
    success: true,
    message: 'sent success to pathao',
    data: result,
  });
});
