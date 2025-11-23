const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

// REGISTER
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password || !confirmPassword)
            return res.status(400).json({ message: 'All fields required' });

        if (password !== confirmPassword)
            return res.status(400).json({ message: 'Passwords do not match' });

        if (password.length < 6)
            return res.status(400).json({ message: 'Password min 6 chars' });

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: 'Email already registered' });

        const hashed = await bcrypt.hash(password, 12);
        const created = await User.create({ username, email, password: hashed });

        const jwtSecret = process.env.JWT_SECRET || 'dev_secret_change_me';
        const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';

        const token = jwt.sign(
            { id: created._id.toString(), username, email },
            jwtSecret,
            { expiresIn: jwtExpiresIn }
        );

        try {
            const dataDir = path.join(__dirname, '..', 'data');
            const usersJsonPath = path.join(dataDir, 'users.json');
            if (!fs.existsSync(dataDir)) {
                fs.mkdirSync(dataDir, { recursive: true });
            }
            let existingJson = [];
            if (fs.existsSync(usersJsonPath)) {
                try {
                    const raw = fs.readFileSync(usersJsonPath, 'utf-8');
                    existingJson = JSON.parse(raw || '[]');
                    if (!Array.isArray(existingJson)) existingJson = [];
                } catch (e) {
                    existingJson = [];
                }
            }
            existingJson.push({
                id: created._id.toString(),
                username,
                email,
                createdAt: new Date().toISOString()
            });
            fs.writeFileSync(usersJsonPath, JSON.stringify(existingJson, null, 2), 'utf-8');
        } catch (fileErr) {
            console.error('Failed to write users.json:', fileErr?.message || fileErr);
        }

        return res.status(201).json({
            message: 'User registered successfully',
            token,
            user: { id: created._id.toString(), username, email }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Email & password required' });

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ message: 'Incorrect password' });

        const jwtSecret = process.env.JWT_SECRET || 'dev_secret_change_me';
        const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';

        const token = jwt.sign(
            { id: user._id.toString(), username: user.username, email: user.email },
            jwtSecret,
            { expiresIn: jwtExpiresIn }
        );

        res.json({ token, user: { id: user._id.toString(), username: user.username, email: user.email } });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
