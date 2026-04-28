import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { ICompanyInfo } from './companyInfoInterface';
import { CompanyInfo } from './companyInfoModel';

export const addCompanyInfoService = async (data: ICompanyInfo) => {
  const isExist = await CompanyInfo.findOne();
  if (isExist)
    throw new AppError(httpStatus.BAD_REQUEST, 'CompanyInfo already exist');

  const result = await CompanyInfo.create(data);
  return result;
};

export const getCompanyInfoService = async () => {
  const result = await CompanyInfo.findOne();
  return result;
};

export const updateCompanyInfoService = async (
  id: string,
  data: ICompanyInfo,
) => {
  const isExist = await CompanyInfo.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'CompanyInfo not found');

  const result = await CompanyInfo.findByIdAndUpdate(id, data, { new: true });
  return result;
};
