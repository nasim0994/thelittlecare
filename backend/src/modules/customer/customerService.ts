import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import QueryBuilder from '../../builders/QueryBuilder';
import { ICustomer } from './customerInterface';
import { Customer } from './customerModel';
import bcrypt from 'bcrypt';
import { createToken } from '../../utils/createToken';
import config from '../../config';
import { deleteFile } from '../../utils/deleteFile';

export const addCustomerService = async (data: ICustomer) => {
  const isExistCustomer = await Customer.findOne({
    phone: data.phone,
  });

  if (isExistCustomer) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'Customer already exist with this phone number',
    );
  }

  const result = await Customer.create(data);
  return result;
};

export const registerCustomerService = async (data: ICustomer) => {
  const isExistCustomer = await Customer.findOne({
    phone: data.phone,
  });

  if (isExistCustomer) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'Customer already exist with this phone number',
    );
  }

  const newData = {
    ...data,
    source: 'e-commerce',
    date: new Date(),
  };

  const result = await Customer.create(newData);
  return result;
};

export const loginCustomerService = async (data: {
  phone: string;
  password: string;
}) => {
  const customer = await Customer.findOne({ phone: data?.phone }).select(
    '+password',
  );

  if (!customer) {
    throw new AppError(httpStatus.NOT_FOUND, 'This customer is not found !');
  }

  // checking if the customer is blocked
  const isActive = customer?.isActive;

  if (!isActive) {
    throw new AppError(httpStatus.FORBIDDEN, 'This customer is inactive !');
  }

  //checking if the password is correct
  const isMatch = await bcrypt.compare(data?.password, customer?.password);

  if (!isMatch)
    throw new AppError(httpStatus.FORBIDDEN, 'Password do not matched');

  //create token and sent to the client
  const jwtPayload = {
    _id: customer?._id,
    phone: customer?.phone,
    name: customer?.name,
    role: 'customer',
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

export const getAllCustomerService = async (query: Record<string, unknown>) => {
  const CustomerQuery = new QueryBuilder(Customer.find(), query)
    .search(['name', 'phone', 'email'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await CustomerQuery.countTotal();
  const data = await CustomerQuery.modelQuery;

  return {
    meta,
    data,
  };
};

export const getByIdCustomerService = async (id: string) => {
  const result = await Customer.findById(id);
  return result;
};

export const updateCustomerService = async (
  id: string,
  data: Partial<ICustomer>,
) => {
  const isExistCustomer = await Customer.findById(id);

  if (!isExistCustomer) {
    throw new AppError(httpStatus.NOT_FOUND, 'This customer is not found !');
  }

  const result = await Customer.findByIdAndUpdate(id, data, { new: true });

  return result;
};

export const updateCustomerProfileService = async (
  id: string,
  data: Partial<ICustomer>,
) => {
  const isExistCustomer = await Customer.findById(id);

  if (!isExistCustomer) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.NOT_FOUND, 'This customer is not found !');
  }

  const result = await Customer.findByIdAndUpdate(id, data, { new: true });
  if (result && data?.image && isExistCustomer?.image)
    deleteFile(`./uploads/${isExistCustomer?.image}`);
  return result;
};

export const deleteCustomerService = async (id: string) => {
  const isExistCustomer = await Customer.findById(id);

  if (!isExistCustomer) {
    throw new AppError(httpStatus.NOT_FOUND, 'This customer is not found !');
  }
  const result = await Customer.findByIdAndDelete(id);
  return result;
};

export const updateCustomerPasswordService = async (
  id: string,
  data: { oldPassword: string; newPassword: string },
) => {
  const isExist = await Customer.findById(id).select('+password');
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'customer not found!');

  const { oldPassword, newPassword } = data;
  const isMatch = await bcrypt.compare(oldPassword, isExist?.password);
  if (!isMatch)
    throw new AppError(httpStatus.UNAUTHORIZED, 'Password do not matched');

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(newPassword, salt);
  const newData = { password: hashPassword };

  const result = await Customer.findByIdAndUpdate(id, newData, { new: true });
  return result;
};
