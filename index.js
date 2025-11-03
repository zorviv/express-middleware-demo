const express = require('express');
const app = express();
const PORT = 3000;

// Middleware 1: Logging Middleware
// Logs HTTP method, request URL, and timestamp for every incoming request
const loggingMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

// Middleware 2: Bearer Token Authentication Middleware
// Checks for Authorization header with Bearer token 'mysecrettoken'
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  if (!authHeader) {
    return res.status(401).json({ 
      error: 'Authorization header missing',
      message: 'Please provide a Bearer token in the Authorization header' 
    });
  }
  
  const token = authHeader.split(' ')[1]; // Extract token from 'Bearer <token>'
  
  if (!token) {
    return res.status(401).json({ 
      error: 'Bearer token missing',
      message: 'Authorization header format should be: Bearer <token>' 
    });
  }
  
  if (token !== 'mysecrettoken') {
    return res.status(403).json({ 
      error: 'Invalid token',
      message: 'Access denied. Invalid Bearer token provided.' 
    });
  }
  
  // Token is valid, proceed to the next middleware/route
  next();
};

// Apply logging middleware globally to all routes
app.use(loggingMiddleware);

// Route 1: Public Route (no authentication required)
app.get('/public', (req, res) => {
  res.json({ 
    message: 'Welcome to the public route!',
    info: 'This route is accessible without authentication.' 
  });
});

// Route 2: Protected Route (requires Bearer token authentication)
app.get('/protected', authMiddleware, (req, res) => {
  res.json({ 
    message: 'Welcome to the protected route!',
    info: 'You have successfully authenticated with the correct Bearer token.',
    token: 'mysecrettoken' 
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('\nTest the routes:');
  console.log(`Public route: curl http://localhost:${PORT}/public`);
  console.log(`Protected route: curl -H "Authorization: Bearer mysecrettoken" http://localhost:${PORT}/protected`);
});
