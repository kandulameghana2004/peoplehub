
function isAuthenticated(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            message: 'Access denied. Please log in first.'
        });
    }

    next();
}

function isAdmin(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            message: 'Please log in first.'
        });
    }

    if (req.session.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied. Admin permission required.'
        });
    }

    next();
}

module.exports = {
    isAuthenticated,
    isAdmin
};
