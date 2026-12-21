
const bcrypt = require('bcrypt');
const db = require('../config/database');

// REGISTER — all new users are candidates
exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: 'All fields are required.'
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: 'Password must contain at least 8 characters.'
        });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanUsername || !cleanEmail) {
        return res.status(400).json({
            message: 'Username and email cannot be empty.'
        });
    }

    try {
        db.get(
            'SELECT id FROM users WHERE email = ?',
            [cleanEmail],
            async (error, user) => {
                if (error) {
                    return res.status(500).json({
                        message: 'Database error.'
                    });
                }

                if (user) {
                    return res.status(409).json({
                        message: 'Email already registered.'
                    });
                }

                try {
                    const hashedPassword = await bcrypt.hash(password, 10);

                    db.run(
                        `INSERT INTO users
                        (username, email, password, role)
                        VALUES (?, ?, ?, 'candidate')`,
                        [cleanUsername, cleanEmail, hashedPassword],
                        function (insertError) {
                            if (insertError) {
                                return res.status(500).json({
                                    message: 'Registration failed.'
                                });
                            }

                            res.status(201).json({
                                message: 'Candidate registration successful!',
                                user: {
                                    id: this.lastID,
                                    username: cleanUsername,
                                    email: cleanEmail,
                                    role: 'candidate'
                                }
                            });
                        }
                    );
                } catch (hashError) {
                    res.status(500).json({
                        message: 'Password processing failed.'
                    });
                }
            }
        );
    } catch (error) {
        res.status(500).json({
            message: 'Server error.'
        });
    }
};

// LOGIN — verify user role
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required.'
        });
    }

    const cleanEmail = email.trim().toLowerCase();

    db.get(
        'SELECT * FROM users WHERE email = ?',
        [cleanEmail],
        async (error, user) => {
            if (error) {
                return res.status(500).json({
                    message: 'Database error.'
                });
            }

            if (!user) {
                return res.status(401).json({
                    message: 'Invalid email or password.'
                });
            }

            try {
                const passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!passwordMatch) {
                    return res.status(401).json({
                        message: 'Invalid email or password.'
                    });
                }

                req.session.userId = user.id;
                req.session.role = user.role;

                res.json({
                    message: 'Login successful!',
                    user: {
                        id: user.id,
                        username: user.username,
                        email: user.email,
                        role: user.role
                    }
                });
            } catch (compareError) {
                res.status(500).json({
                    message: 'Login failed.'
                });
            }
        }
    );
};

// CHECK LOGIN STATUS
exports.getCurrentUser = (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            message: 'Please log in first.'
        });
    }

    db.get(
        'SELECT id, username, email, role FROM users WHERE id = ?',
        [req.session.userId],
        (error, user) => {
            if (error || !user) {
                return res.status(401).json({
                    message: 'User session is invalid.'
                });
            }

            res.json({ user });
        }
    );
};

// LOGOUT
exports.logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed.'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: 'Logout successful!'
        });
    });
};
