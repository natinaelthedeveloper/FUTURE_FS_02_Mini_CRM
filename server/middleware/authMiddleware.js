import jwt from 'jsonwebtoken';

export default function authMiddleware(req, res, next) {
  const authHeader = req.header('Authorization');
  const token = authHeader && authHeader.startsWith('Bearer ') 
    ? authHeader.split(' ')[1] 
    : authHeader;

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(
      token, 
      process.env.JWT_SECRET || 'your_default_jwt_secret_key'
    );

    req.user = {
      id: decoded.id || decoded._id || decoded.userId
    };

    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is invalid or has expired' });
  }
}