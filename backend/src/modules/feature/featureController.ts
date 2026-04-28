import { catchAsync } from '../../utils/catchAsync';
import { deleteFile } from '../../utils/deleteFile';
import {
  addFeatureService,
  deleteFeatureService,
  getAllFeatureService,
  getSingleFeatureService,
  updateFeatureService,
} from './featureService';

export const addFeatureController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;

  const data = {
    ...req.body,
    image: `/feature/${image}`,
  };

  try {
    const result = await addFeatureService(data);

    res.status(200).json({
      success: true,
      message: 'Feature add successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/feature/${image}`);
    next(error);
  }
});

export const getAllFeatureController = catchAsync(async (req, res) => {
  const result = await getAllFeatureService();

  res.status(200).json({
    success: true,
    message: 'Categories get successfully',
    data: result,
  });
});

export const getSingleFeatureController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleFeatureService(id);

  res.status(200).json({
    success: true,
    message: 'Feature get successfully',
    data: result,
  });
});

export const updateFeatureController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  const id = req.params.id;

  try {
    const data = {
      ...req.body,
      image: image ? `/feature/${image}` : undefined,
    };

    const result = await updateFeatureService(id, data);

    res.status(200).json({
      success: true,
      message: 'Feature update successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/feature/${image}`);
    next(error);
  }
});

export const deleteFeatureController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteFeatureService(id);

  res.status(200).json({
    success: true,
    message: 'Feature delete successfully',
  });
});
