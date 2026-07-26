import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/admin.model.js';

export const login = async (request, response) => {
  const { email, password } = request.body;
  const admin = await Admin.findOne({ email: email?.toLowerCase() });

  if (!admin || !(await bcrypt.compare(password || '', admin.password))) {
    return response.status(401).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '8h' });
  return response.json({ token });
};
