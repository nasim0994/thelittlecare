import config from '../../config';
import AppError from '../../errors/AppError';
import { createToken, verifyToken } from '../../utils/createToken';
import { User } from '../user/userModel';
import { ILoginUser } from './authInterface';
import httpStatus from 'http-status';
import bcrypt from 'bcrypt';
import { Customer } from '../customer/customerModel';

export const loginUserService = async (payload: ILoginUser) => {
  // checking if the user is exist
  const user = await User.findOne({ email: payload?.email }).select(
    '+password',
  );

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, 'This user is not found !');
  }

  // checking if the user is blocked
  const isDeleted = user?.isDeleted;

  if (isDeleted) {
    throw new AppError(httpStatus.FORBIDDEN, 'This user is delete !');
  }

  //checking if the password is correct
  const isMatch = await bcrypt.compare(payload?.password, user?.password);

  if (!isMatch)
    throw new AppError(httpStatus.FORBIDDEN, 'Password do not matched');

  //create token and sent to the client
  const jwtPayload = {
    _id: user?._id,
    email: user?.email,
    name: user?.name,
    role: user?.role,
  };

  const accessToken = createToken(
    jwtPayload,
    config.JWT_ACCESS_SECRET as string,
    config.JWT_ACCESS_EXPIRES_IN as string,
  );

  const refreshToken = createToken(
    jwtPayload,
    config.JWT_REFRESH_SECRET as string,
    config.JWT_REFRESH_EXPIRES_IN as string,
  );

  return {
    accessToken,
    refreshToken,
  };
};

export const refreshTokenService = async (token: {
  refreshToken: string;
  customerRefreshToken: string;
}) => {
  const { refreshToken, customerRefreshToken } = token;
  let adminAccessToken = null;
  let customerAccessToken = null;

  // ---- Handle Admin Refresh Token ----
  if (refreshToken) {
    try {
      const decoded = verifyToken(
        refreshToken,
        config.JWT_REFRESH_SECRET as string,
      );

      const { email } = decoded;
      const user = await User.findOne({ email });

      if (!user) {
        throw new AppError(httpStatus.NOT_FOUND, 'This user is not found !');
      }

      if (user?.isDeleted) {
        throw new AppError(httpStatus.FORBIDDEN, 'This user is blocked !');
      }

      const jwtPayload = {
        _id: user?._id,
        email: user?.email,
        name: user?.name,
        role: user?.role,
      };

      adminAccessToken = createToken(
        jwtPayload,
        config.JWT_ACCESS_SECRET as string,
        config.JWT_ACCESS_EXPIRES_IN as string,
      );
    } catch (err) {
      const error = err as Error;
      // eslint-disable-next-line no-console
      console.error('Admin refresh token invalid or expired:', error.message);
      adminAccessToken = null;
    }
  }

  // ---- Handle Customer Refresh Token ----
  if (customerRefreshToken) {
    try {
      const customerDecoded = verifyToken(
        customerRefreshToken,
        config.JWT_REFRESH_SECRET as string,
      );

      const { phone } = customerDecoded;
      const customer = await Customer.findOne({ phone });

      if (!customer) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          'This customer is not found !',
        );
      }

      if (!customer?.isActive) {
        throw new AppError(
          httpStatus.FORBIDDEN,
          'This customer is not active !',
        );
      }

      const jwtPayload = {
        _id: customer?._id,
        phone: customer?.phone,
        name: customer?.name,
        role: 'customer',
      };

      customerAccessToken = createToken(
        jwtPayload,
        config.JWT_ACCESS_SECRET as string,
        config.JWT_ACCESS_EXPIRES_IN as string,
      );
    } catch (err) {
      const error = err as Error;
      // eslint-disable-next-line no-console
      console.error(
        'Customer refresh token invalid or expired:',
        error.message,
      );
      customerAccessToken = null;
    }
  }

  return { adminAccessToken, customerAccessToken };
};
