import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { JwtPayload } from 'jsonwebtoken';
import config from '../config';
import AppError from '../errors/AppError';
import { catchAsync } from '../utils/catchAsync';
import { verifyToken } from '../utils/createToken';
import { Customer } from '../modules/customer/customerModel';

export const customerAuth = () => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['customer-authorization'] as string;

    // checking if the token is missing
    if (!token) {
      throw new AppError(
        httpStatus.UNAUTHORIZED,
        'You are not authorized! missing token',
      );
    }

    // checking if the given token is valid
    let decoded;
    try {
      decoded = verifyToken(token, config.JWT_ACCESS_SECRET as string);
    } catch {
      throw new AppError(
        httpStatus.UNAUTHORIZED,
        'You are not authorized! invalid token',
      );
    }

    const { phone } = decoded;

    // checking if the customer is exist
    const customer = await Customer.findOne({ phone });

    if (!customer)
      throw new AppError(httpStatus.NOT_FOUND, 'This customer is not found !');

    // checking if the customer status
    const isActive = customer?.isActive;

    if (!isActive) {
      throw new AppError(httpStatus.FORBIDDEN, 'This customer is deleted !');
    }

    req.customer = decoded as JwtPayload & { role: string };
    next();
  });
};
