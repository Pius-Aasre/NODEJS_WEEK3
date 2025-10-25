// controllers/productController.js
exports.getAllProducts = (req, res) => {
    res.json([
      { id: 1, name: 'Laptop', price: 1500 },
      { id: 2, name: 'Phone', price: 800 }
    ]);
  };
  
  exports.createProduct = (req, res) => {
    const newProduct = req.body;
    res.status(201).json({ message: 'Product added successfully', product: newProduct });
  };
  