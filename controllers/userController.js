// controllers/userController.js
exports.getAllUsers = (req, res) => {
    res.json([
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' }
    ]);
  };
  
  exports.createUser = (req, res) => {
    const newUser = req.body;
    res.status(201).json({ message: 'User created successfully', user: newUser });
  };
  