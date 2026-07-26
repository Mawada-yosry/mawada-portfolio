import jwt from 'jsonwebtoken';

export const protect = (request, response, next) => {
  const authorization = request.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Unauthorized' });
  }

  try {
    request.admin = jwt.verify(authorization.split(' ')[1], process.env.JWT_SECRET);
    next();
  } catch {
    return response.status(401).json({ message: 'Invalid or expired token' });
  }
};
