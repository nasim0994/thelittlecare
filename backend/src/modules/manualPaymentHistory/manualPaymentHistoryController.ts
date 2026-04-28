import { catchAsync } from '../../utils/catchAsync';
import {
  addManualPaymentHistoryService,
  deleteManualPaymentHistoryService,
  getAllManualPaymentHistoryService,
  getSingleManualPaymentHistoryService,
  updateManualPaymentHistoryService,
  updateManualPaymentHistoryStatusService,
} from './manualPaymentHistoryService';

export const addManualPaymentHistoryController = catchAsync(
  async (req, res) => {
    const result = await addManualPaymentHistoryService(req.body);

    res.status(200).json({
      success: true,
      message: 'Manual Payment History add successfully',
      data: result,
    });
  },
);

export const getAllManualPaymentHistoryController = catchAsync(
  async (req, res) => {
    const { meta, data } = await getAllManualPaymentHistoryService(req.query);

    res.status(200).json({
      success: true,
      message: 'Manual Payment Histories get successfully',
      meta,
      data,
    });
  },
);

export const getSingleManualPaymentHistoryController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const result = await getSingleManualPaymentHistoryService(id);

    res.status(200).json({
      success: true,
      message: 'Manual Payment History get successfully',
      data: result,
    });
  },
);

export const updateManualPaymentHistoryController = catchAsync(
  async (req, res) => {
    const id = req.params.id;

    const result = await updateManualPaymentHistoryService(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Manual Payment History update successfully',
      data: result,
    });
  },
);

export const deleteManualPaymentHistoryController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    await deleteManualPaymentHistoryService(id);

    res.status(200).json({
      success: true,
      message: 'Manual Payment History delete successfully',
    });
  },
);

export const updateManualPaymentHistoryStatusController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    await updateManualPaymentHistoryStatusService(id, status);

    res.status(200).json({
      success: true,
      message: 'Manual Payment History status update successfully',
    });
  },
);
