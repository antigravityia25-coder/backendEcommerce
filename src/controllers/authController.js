const authService = require('../services/authService');

class AuthController {
    // POST /api/auth/register
    async register(req, res, next) {
        try {
            const result = await authService.register(req.body);
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    }

    // POST /api/auth/login
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await authService.login(email, password);
            res.json(result);
        } catch (error) {
            error.status = 401;
            next(error);
        }
    }

    // GET /api/auth/me
    async getCurrentUser(req, res, next) {
        try {
            const user = await authService.getCurrentUser(req.user.id);
            res.json(user);
        } catch (error) {
            next(error);
        }
    }

    // GET /api/auth/users
    async getAllUsers(req, res, next) {
        try {
            const users = await authService.getAllUsers();
            res.json(users);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/auth/users/:id/status
    async updateUserStatus(req, res, next) {
        try {
            const { isActive } = req.body;
            const user = await authService.updateUserStatus(req.params.id, isActive);
            res.json(user);
        } catch (error) {
            next(error);
        }
    }

    // POST /api/auth/admin
    async createAdmin(req, res, next) {
        try {
            const result = await authService.createAdmin(req.body);
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
