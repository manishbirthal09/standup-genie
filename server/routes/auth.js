import express from 'express';
import passport from 'passport';

const router = express.Router();

// GitHub OAuth start
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

// GitHub OAuth callback
router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: '/' }),
  (req, res) => {
    res.send(`✅ Logged in as ${req.user.username}`);
  }
);

// Logout
router.get('/logout', (req, res) => {
  req.logout(() => res.send('Logged out'));
});

// Current user
router.get('/me', (req, res) => {
  if (req.user) return res.json(req.user);
  res.status(401).json({ message: 'Not authenticated' });
});

export default router;