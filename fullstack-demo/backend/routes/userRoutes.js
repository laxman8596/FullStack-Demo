import express from 'express';
import { registerUser, loginUser, logoutUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// Debug route
router.get('/debug', async (req, res) => {
  try {
    const User = (await import('../models/user.js')).default;
    const users = await User.find({}, 'name email password');
    res.json({ users, count: users.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
