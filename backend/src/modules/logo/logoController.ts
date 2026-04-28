import {
  addLogoService,
  getLogoService,
  updateLogoService,
} from './logoService';
import httpStatus from 'http-status';
import { ILogo } from './logoInterface';
import { catchAsync } from '../../utils/catchAsync';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import type { Express } from 'express';

export const addLogo = catchAsync(async (req, res, next) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] };

  const logo = files.logo[0].filename;
  const logoLight = files.logoLight && files.logoLight[0].filename;

  if (!logo) throw new AppError(httpStatus.NOT_FOUND, 'Logo is required !');

  const data: ILogo = {
    logo: `/logo/${logo}`,
    logoLight: `/logo/${logoLight}`,
  };

  try {
    const result = await addLogoService(data);

    res.status(200).json({
      success: true,
      message: 'Logo add successfully',
      data: result,
    });
  } catch (error) {
    deleteFile(`./uploads/logo/${logo}`);
    next(error);
  }
});

export const getLogo = catchAsync(async (req, res) => {
  const result = await getLogoService();

  res.status(200).json({
    success: true,
    message: 'Logo get successfully',
    data: result,
  });
});

export const updateLogo = catchAsync(async (req, res, next) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] };
  const logo = files.logo && files.logo[0].filename;
  const logoLight = files.logoLight && files.logoLight[0].filename;
  const id = req.params.id;

  const data: ILogo = {
    logo: logo && `/logo/${logo}`,
    logoLight: logoLight ? `/logo/${logoLight}` : undefined,
  };

  try {
    const result = await updateLogoService(data, id);

    res.status(200).json({
      success: true,
      message: 'Logo update successfully',
      data: result,
    });
  } catch (error) {
    deleteFile(`./uploads/logo/${logo}`);
    next(error);
  }
});
