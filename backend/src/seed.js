import bcrypt from 'bcryptjs';
import { Admin } from './models/admin.model.js';
import { Portfolio } from './models/portfolio.model.js';
import { defaultContent } from './data/default-content.js';

const CONTENT_VERSION = 2;

export const seedDatabase = async () => {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.JWT_SECRET) {
    throw new Error('ADMIN_EMAIL, ADMIN_PASSWORD and JWT_SECRET are required in backend/.env');
  }

  const adminCount = await Admin.countDocuments();

  if (!adminCount) {
    await Admin.create({
      email: process.env.ADMIN_EMAIL.toLowerCase(),
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12)
    });
    console.log('Default admin created');
  }

  const portfolio = await Portfolio.findOne();

  if (!portfolio) {
    await Portfolio.create({ content: defaultContent, contentVersion: CONTENT_VERSION });
    console.log('Default portfolio content created');
    return;
  }

  if ((portfolio.contentVersion || 0) < CONTENT_VERSION) {
    portfolio.content = defaultContent;
    portfolio.contentVersion = CONTENT_VERSION;
    await portfolio.save();
    console.log('Portfolio content upgraded to the latest version');
  }
};
