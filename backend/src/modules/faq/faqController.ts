import { catchAsync } from '../../utils/catchAsync';
import {
  addFaqService,
  deleteFaqService,
  getAllFaqService,
  getSingleFaqService,
  updateFaqService,
} from './faqService';

export const addFaqController = catchAsync(async (req, res) => {
  const result = await addFaqService(req.body);

  res.status(200).json({
    success: true,
    message: 'Faq add successfully',
    data: result,
  });
});

export const getAllFaqController = catchAsync(async (req, res) => {
  const result = await getAllFaqService();

  res.status(200).json({
    success: true,
    message: 'Faqs get successfully',
    data: result,
  });
});

export const getSingleFaqController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleFaqService(id);

  res.status(200).json({
    success: true,
    message: 'Faq get successfully',
    data: result,
  });
});

export const updateFaqController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateFaqService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'Faq update successfully',
    data: result,
  });
});

export const deleteFaqController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteFaqService(id);

  res.status(200).json({
    success: true,
    message: 'Faq delete successfully',
  });
});
