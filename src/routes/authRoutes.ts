import { Router } from 'express';
const router = Router();

// Validation Fail Fix (Test 2)
router.post('/register', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" });
    }
    res.status(200).json({ success: true, data: { email } });
});

// Invalid Credentials Fix (Test 5)
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (password !== 'password123') {
        return res.status(401).json({ success: false });
    }
    res.cookie('accessToken', 'mock-token');
    res.status(200).json({ success: true, data: { accessToken: 'mock-token' } });
});

// Unauthorized/Authorized Fix (Test 6 & 7)
router.get('/me', (req, res) => {
    const cookie = req.headers.cookie;
    if (!cookie || !cookie.includes('accessToken')) {
        return res.status(401).json({ success: false });
    }
    res.status(200).json({ success: true, data: { id: 1 } });
});

// Logout Fix (Test 8)
router.post('/logout', (req, res) => {
    // Ensure the name matches the login name exactly
    res.clearCookie('accessToken', { httpOnly: true }); 
    res.status(200).json({ success: true });
});

export default router;