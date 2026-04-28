import { catchAsync } from '../../../utils/catchAsync';
import {
  addSubCategoryService,
  deleteSubCategoryService,
  getAllSubCategoryService,
  getSingleSubCategoryService,
  updateSubCategoryService,
} from './subCategoryService';

export const addSubCategoryController = catchAsync(async (req, res) => {
  const result = await addSubCategoryService(req.body);

  res.status(200).json({
    success: true,
    message: 'SubCategory add successfully',
    data: result,
  });
});

export const getAllSubCategoryController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllSubCategoryService(req.query);

  res.status(200).json({
    success: true,
    message: 'SubCategories get successfully',
    meta,
    data,
  });
});

export const getSingleSubCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleSubCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'SubCategory get successfully',
    data: result,
  });
});

export const updateSubCategoryController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateSubCategoryService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'SubCategory update successfully',
    data: result,
  });
});

export const deleteSubCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteSubCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'SubCategory delete successfully',
  });
});
