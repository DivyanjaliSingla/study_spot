const jwt = require('jsonwebtoken');
const SECRET_KEY = '55360c7df6c09b897892f32a06ee4a030af9350f2793ad2eb2ee9d691cfff9d5c0d52191eec3438243077c048d62dd57e2423cfacb2f484be41a288ebd125fc4';

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"

  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
}

module.exports = authenticateToken;
