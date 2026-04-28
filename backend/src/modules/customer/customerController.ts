import config from '../../config';
import { catchAsync } from '../../utils/catchAsync';
import { deleteFile } from '../../utils/deleteFile';
import {
  addCustomerService,
  deleteCustomerService,
  getAllCustomerService,
  getByIdCustomerService,
  loginCustomerService,
  registerCustomerService,
  updateCustomerPasswordService,
  updateCustomerProfileService,
  updateCustomerService,
} from './customerService';
import httpStatus from 'http-status';

export const addCustomerController = catchAsync(async (req, res) => {
  const result = await addCustomerService(req.body);

  res.status(httpStatus.OK).json({
    success: true,
    message: 'Customer add successfully',
    data: result,
  });
});

export const registerCustomerController = catchAsync(async (req, res) => {
  const result = await registerCustomerService(req.body);

  res.status(200).json({
    success: true,
    message: 'Customer registered successfully',
    data: result,
  });
});

export const loginCustomerController = catchAsync(async (req, res) => {
  const result = await loginCustomerService(req.body);
  const { refreshToken, accessToken } = result;

  res.cookie('customerRefreshToken', refreshToken, {
    secure: config.NODE_ENV === 'production' ? true : false,
    httpOnly: true,
    sameSite: config.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Customer is login successfully!',
    data: {
      accessToken,
    },
  });
});

export const getAllCustomerController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllCustomerService(req.query);

  res.status(200).json({
    success: true,
    message: 'Customers get successfully',
    meta,
    data,
  });
});

export const getByIdCustomerController = catchAsync(async (req, res) => {
  const result = await getByIdCustomerService(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Customer get successfully',
    data: result,
  });
});

export const updateCustomerController = catchAsync(async (req, res) => {
  const result = await updateCustomerService(req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Customer updated successfully',
    data: result,
  });
});

export const updateCustomerProfileController = catchAsync(
  async (req, res, next) => {
    const image: string | undefined = req?.file?.filename;
    const id = req.params.id;

    const data = {
      ...req.body,
      image: image ? `/customer/${image}` : undefined,
    };

    try {
      const result = await updateCustomerProfileService(id, data);

      res.status(200).json({
        success: true,
        message: 'Customer profile update successfully',
        data: result,
      });
    } catch (error) {
      if (image) deleteFile(`./uploads/customer/${image}`);
      next(error);
    }
  },
);

export const deleteCustomerController = catchAsync(async (req, res) => {
  const result = await deleteCustomerService(req.params.id);
  res.status(200).json({
    success: true,
    message: 'Customer deleted successfully',
    data: result,
  });
});

export const updateCustomerPasswordController = catchAsync(async (req, res) => {
  const body = req.body;
  const id = req.params.id;

  const result = await updateCustomerPasswordService(id, body);
  res.status(200).json({
    success: true,
    message: 'Password update successfully',
    data: result,
  });
});
