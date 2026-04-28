import mongoose from 'mongoose';
import AppError from '../../errors/AppError';
import { Customer } from '../customer/customerModel';
import { Product } from '../product/product/productModel';
import { IReview } from './reviewInterface';
import { Review } from './reviewModel';
import httpStatus from 'http-status';
import QueryBuilder from '../../builders/QueryBuilder';

export const addReviewService = async (data: IReview) => {
  const { product, customer, rating } = data;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // -----------------check product-----------------
    const isExistProduct = await Product.findById(product).session(session);
    if (!isExistProduct) {
      throw new AppError(httpStatus.NOT_FOUND, 'Product not found');
    }

    // -----------------check customer----------------
    const isExistCustomer = await Customer.findById(customer).session(session);
    if (!isExistCustomer) {
      throw new AppError(httpStatus.NOT_FOUND, 'Customer not found');
    }

    // -----------------calculate new rating-----------
    const totalRating = isExistProduct.rating
      ? isExistProduct.rating * isExistProduct.reviewer + rating
      : rating;

    const totalReviewer = isExistProduct.reviewer
      ? isExistProduct.reviewer + 1
      : 1;

    const newRating = (totalRating / totalReviewer).toFixed(1);

    // -----------------update product----------------
    await Product.findByIdAndUpdate(
      product,
      {
        $set: {
          rating: newRating,
          reviewer: totalReviewer,
        },
      },
      { new: true, session },
    );

    // -----------------create review-----------------
    const review = await Review.create([{ ...data }], { session });

    await session.commitTransaction();
    session.endSession();

    return review[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllReviewService = async (query: any) => {
  const reviewQuery = new QueryBuilder(
    Review.find().populate('customer product', 'name phone thumbnail'),
    query,
  )
    .search([])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await reviewQuery.countTotal();
  const data = await reviewQuery.modelQuery;

  return {
    meta,
    data,
  };
};

export const deleteReviewService = async (
  id: string,
  data: { customer: string },
) => {
  const { customer } = data;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const review = await Review.findById(id).session(session);
    if (!review) {
      throw new AppError(httpStatus.NOT_FOUND, 'Review not found');
    }

    if (review.customer.toString() !== customer) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        'You are not allowed to delete this review',
      );
    }

    //   update product rating, reviewer
    const product = await Product.findOne({ _id: review?.product });
    const rating = product?.rating ?? 0;
    const reviewer = product?.reviewer ?? 0;

    const totalRating = rating * reviewer - review?.rating;
    const totalReviewer = reviewer - 1;

    const newRating = totalReviewer
      ? Number((totalRating / totalReviewer).toFixed(1))
      : 0;

    await Product.findOneAndUpdate(
      { _id: review?.product },
      {
        $set: {
          rating: newRating,
          reviewer: totalReviewer,
        },
      },
      { new: true, session },
    );

    await Review.findByIdAndDelete(id).session(session);

    await session.commitTransaction();
    session.endSession();

    return {
      success: true,
      message: 'Review deleted successfully',
    };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const updateReviewService = async (
  id: string,
  data: { customer: string; rating: number; description: string },
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { customer } = data;

    const review = await Review.findById(id).session(session);
    if (!review) {
      throw new AppError(httpStatus.NOT_FOUND, 'Review not found');
    }

    if (review.customer.toString() !== customer) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        'You are not allowed to delete this review',
      );
    }

    const product = await Product.findById(review.product).session(session);
    if (!product) {
      throw new AppError(httpStatus.NOT_FOUND, 'Product not found');
    }

    // ---------- recalc product rating ----------
    const totalRating =
      product.rating * product.reviewer - review.rating + data.rating;
    const totalReviewer = product.reviewer;

    const newRating = totalReviewer
      ? Number((totalRating / totalReviewer).toFixed(1))
      : 0;

    await Product.findByIdAndUpdate(
      review.product,
      {
        $set: {
          rating: newRating,
          reviewer: totalReviewer,
        },
      },
      { new: true, session },
    );

    // ---------- update review ----------
    const updatedReview = await Review.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, session },
    );

    await session.commitTransaction();
    session.endSession();

    return {
      success: true,
      message: 'Review updated successfully',
      data: updatedReview,
    };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
