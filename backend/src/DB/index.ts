/* eslint-disable no-console */
import { IPaymentMethod } from '../modules/accounts/paymentMethod/paymentMethodInterface';
import { PaymentMethod } from '../modules/accounts/paymentMethod/paymentMethodModel';
import { IColor } from '../modules/product/color/colorInterface';
import { Color } from '../modules/product/color/colorModel';
import { IUser } from '../modules/user/userInterface';
import { User } from '../modules/user/userModel';

const defaultAdmin: IUser = {
  email: 'info@thelittlecare.com',
  name: 'Super Admin',
  designation: 'Super Admin',
  password: 'info@thelittlecare',
  needsPasswordChange: false,
  role: 'superAdmin',
  isDeleted: false,
  status: 'active',
};

export const seedDefaultAdmin = async () => {
  const isSuperAdminExits = await User.findOne({ role: 'superAdmin' });

  if (!isSuperAdminExits) {
    const result = await User.create(defaultAdmin);
    if (result) {
      console.log('Default superAdmin created successfully');
    }
  }
};

// -----------------default colors-----------------
const defaultColors: IColor[] = [
  { name: 'Black', code: '#000000' },
  { name: 'White', code: '#FFFFFF' },
  { name: 'Red', code: '#FF0000' },
  { name: 'Blue', code: '#0000FF' },
  { name: 'Green', code: '#008000' },
  { name: 'Yellow', code: '#FFFF00' },
  { name: 'Orange', code: '#FFA500' },
  { name: 'Purple', code: '#800080' },
  { name: 'Pink', code: '#FFC0CB' },
  { name: 'Brown', code: '#8B4513' },
  { name: 'Gray', code: '#808080' },
  { name: 'Silver', code: '#C0C0C0' },
  { name: 'Gold', code: '#FFD700' },
  { name: 'Maroon', code: '#800000' },
  { name: 'Navy', code: '#000080' },
  { name: 'Teal', code: '#008080' },
  { name: 'Olive', code: '#808000' },
  { name: 'Beige', code: '#F5F5DC' },
  { name: 'Cream', code: '#FFFDD0' },
  { name: 'Sky Blue', code: '#87CEEB' },
  { name: 'Dark Green', code: '#006400' },
  { name: 'Magenta', code: '#FF00FF' },
];

export const seedDefaultColors = async () => {
  const existing = await Color.countDocuments();

  if (existing === 0) {
    await Color.insertMany(defaultColors);
    console.log('🌈 Default colors inserted successfully!');
  } else {
    console.log('Colors already exist. Skipping seeding.');
  }
};

// -------------------default payment method-----------------------------

const defaultPaymentMethod: IPaymentMethod = {
  name: 'Cash',
  type: 'cash',
  isActive: true,
  balance: 0,
  accNumber: '',
  accHolderName: '',
};

export const seedDefaultPaymentMethod = async () => {
  const existing = await PaymentMethod.countDocuments();

  if (existing === 0) {
    await PaymentMethod.insertMany(defaultPaymentMethod);
    console.log('💳 Default payment method inserted successfully!');
  } else {
    console.log('Payment methods already exist. Skipping seeding.');
  }
};
