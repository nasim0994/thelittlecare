import { catchAsync } from '../../../utils/catchAsync';
import {
  addSubSubCategoryService,
  deleteSubSubCategoryService,
  getAllSubSubCategoryService,
  getSingleSubSubCategoryService,
  updateSubSubCategoryService,
} from './subSubCategoryService';

export const addSubSubCategoryController = catchAsync(async (req, res) => {
  const result = await addSubSubCategoryService(req.body);

  res.status(200).json({
    success: true,
    message: 'SubSubCategory add successfully',
    data: result,
  });
});

export const getAllSubSubCategoryController = catchAsync(async (req, res) => {
  const result = await getAllSubSubCategoryService();

  res.status(200).json({
    success: true,
    message: 'SubCategories get successfully',
    data: result,
  });
});

export const getSingleSubSubCategoryController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const result = await getSingleSubSubCategoryService(id);

    res.status(200).json({
      success: true,
      message: 'SubSubCategory get successfully',
      data: result,
    });
  },
);

export const updateSubSubCategoryController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateSubSubCategoryService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'SubSubCategory update successfully',
    data: result,
  });
});

export const deleteSubSubCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteSubSubCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'SubSubCategory delete successfully',
  });
});
