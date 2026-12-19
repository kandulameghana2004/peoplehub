
function isAuthenticated(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            message: 'Access denied. Please log in first.'
        });
    }

    next();
}

module.exports = isAuthenticated;
