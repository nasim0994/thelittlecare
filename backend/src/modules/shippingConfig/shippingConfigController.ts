import { catchAsync } from '../../utils/catchAsync';
import {
  addShippingConfigService,
  deleteShippingConfigService,
  getAllShippingConfigService,
  getSingleShippingConfigService,
  updateShippingConfigService,
} from './shippingConfigService';

export const addShippingConfigController = catchAsync(async (req, res) => {
  const result = await addShippingConfigService(req.body);

  res.status(200).json({
    success: true,
    message: 'ShippingConfig add successfully',
    data: result,
  });
});

export const getAllShippingConfigController = catchAsync(async (req, res) => {
  const result = await getAllShippingConfigService();

  res.status(200).json({
    success: true,
    message: 'ShippingConfigs get successfully',
    data: result,
  });
});

export const getSingleShippingConfigController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const result = await getSingleShippingConfigService(id);

    res.status(200).json({
      success: true,
      message: 'ShippingConfig get successfully',
      data: result,
    });
  },
);

export const updateShippingConfigController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateShippingConfigService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'ShippingConfig update successfully',
    data: result,
  });
});

export const deleteShippingConfigController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteShippingConfigService(id);

  res.status(200).json({
    success: true,
    message: 'ShippingConfig delete successfully',
  });
});
