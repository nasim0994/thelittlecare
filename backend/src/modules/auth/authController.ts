import { catchAsync } from '../../utils/catchAsync';
import { loginUserService, refreshTokenService } from './authService';
import httpStatus from 'http-status';
import config from '../../config';

export const loginUserController = catchAsync(async (req, res) => {
  const result = await loginUserService(req.body);
  const { refreshToken, accessToken } = result;

  res.cookie('refreshToken', refreshToken, {
    secure: config.NODE_ENV === 'production' ? true : false,
    httpOnly: true,
    sameSite: config.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'User is logged in successfully!',
    data: {
      accessToken,
    },
  });
});

export const refreshTokenController = catchAsync(async (req, res) => {
  const { refreshToken, customerRefreshToken } = req.cookies;

  const token = {
    refreshToken,
    customerRefreshToken,
  };

  const result = await refreshTokenService(token);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Token refreshed successfully',
    data: result,
  });
});
