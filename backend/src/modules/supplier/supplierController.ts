import { catchAsync } from '../../utils/catchAsync';
import httpStatus from 'http-status';
import {
  addSupplierService,
  deleteSupplierService,
  getAllSupplierService,
  getSingleSupplierService,
  updateSupplierService,
} from './supplierService';

export const addSupplierController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addSupplierService(data);

  res.status(200).json({
    success: true,
    message: 'Supplier created successfully',
    data: result,
  });
});

export const getAllSupplierController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllSupplierService(req.query);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Suppliers get successfully!',
    meta,
    data,
  });
});

export const getSingleSupplierController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await getSingleSupplierService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Supplier get successfully',
    data: result,
  });
});

export const updateSupplierController = catchAsync(async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const result = await updateSupplierService(id, data);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Supplier updated successfully',
    data: result,
  });
});

export const deleteSupplierController = catchAsync(async (req, res) => {
  const id = req.params.id;
  await deleteSupplierService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Supplier deleted successfully',
  });
});
