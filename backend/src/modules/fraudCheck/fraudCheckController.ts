import { catchAsync } from '../../utils/catchAsync';
import {
  courierCheckByBdCourierService,
  createFraudCheckService,
  getFraudCheckService,
  updateFraudCheckService,
} from './fraudCheckService';

export const createFraudCheckController = catchAsync(async (req, res) => {
  const result = await createFraudCheckService(req.body);

  res.status(200).json({
    success: true,
    message: 'FraudCheck add successfully',
    data: result,
  });
});

export const getFraudCheckController = catchAsync(async (req, res) => {
  const result = await getFraudCheckService();

  res.status(200).json({
    success: true,
    message: 'FraudCheck get successfully',
    data: result,
  });
});

export const updateFraudCheckController = catchAsync(async (req, res) => {
  const result = await updateFraudCheckService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'FraudCheck update successfully',
    data: result,
  });
});

export const courierCheckByBdCourierController = catchAsync(
  async (req, res) => {
    const { phone } = req.body;
    const result = await courierCheckByBdCourierService(phone);

    res.status(200).json({
      success: true,
      message: 'Courier check successfully',
      data: result,
    });
  },
);
