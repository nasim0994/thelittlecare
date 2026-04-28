import {
  addPaymentGatewayService,
  getPaymentGatewayService,
  updatePaymentGatewayService,
} from './paymentGatewayService';
import { catchAsync } from '../../utils/catchAsync';

export const addPaymentGatewayController = catchAsync(async (req, res) => {
  const result = await addPaymentGatewayService(req.body);

  res.status(200).json({
    success: true,
    message: 'PaymentGateway add successfully',
    data: result,
  });
});

export const getPaymentGatewayController = catchAsync(async (req, res) => {
  const result = await getPaymentGatewayService();

  res.status(200).json({
    success: true,
    message: 'PaymentGateway get successfully',
    data: result,
  });
});

export const updatePaymentGatewayController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await updatePaymentGatewayService(req.body, id);

  res.status(200).json({
    success: true,
    message: 'PaymentGateway update successfully',
    data: result,
  });
});
