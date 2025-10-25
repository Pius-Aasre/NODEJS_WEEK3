const express = require('express')
const server = express()
const PORT = 3000

// Middleware
server.use(express.json());

// Import Routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

// Use Routes
server.use('/api/users', userRoutes);
server.use('/api/products', productRoutes);

// Default Route
server.get('/', (req, res) => {
  res.send('Welcome to My Express App!');
});

// Start Server
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});