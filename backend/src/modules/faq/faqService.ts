import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IFaq } from './faqInterface';
import { Faq } from './faqModel';

export const addFaqService = async (data: IFaq) => {
  const result = await Faq.create(data);
  return result;
};

export const getAllFaqService = async () => {
  const result = await Faq.find({});
  return result;
};

export const getSingleFaqService = async (id: string) => {
  const result = await Faq.findById(id);
  return result;
};

export const updateFaqService = async (id: string, data: IFaq) => {
  const isExist = await Faq.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Faq not found !');

  const result = await Faq.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteFaqService = async (id: string) => {
  const isExist = await Faq.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Faq not found !');

  await Faq.findByIdAndDelete(id);
  return true;
};
