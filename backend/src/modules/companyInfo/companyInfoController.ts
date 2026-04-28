import { catchAsync } from '../../utils/catchAsync';
import {
  addCompanyInfoService,
  getCompanyInfoService,
  updateCompanyInfoService,
} from './companyInfoService';

export const addCompanyInfoController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addCompanyInfoService(data);

  res.status(200).json({
    success: true,
    message: 'CompanyInfo create successfully',
    data: result,
  });
});

export const getCompanyInfoController = catchAsync(async (req, res) => {
  const result = await getCompanyInfoService();

  res.status(200).json({
    success: true,
    message: 'CompanyInfo get successfully',
    data: result,
  });
});

export const updateCompanyInfoController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const result = await updateCompanyInfoService(id, data);

  res.status(200).json({
    success: true,
    message: 'CompanyInfo update successfully',
    data: result,
  });
});
