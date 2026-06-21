const express = require('express');
const validate = require('../middlewares/validate');
const { authenticate, authorize } = require('../middlewares/auth');
const { updateUserSchema } = require('../utils/schemas');
const userController = require('../controllers/user.controller');

const router = express.Router();

router.use(authenticate, authorize('admin'));
router.get('/', userController.listUsers);
router.get('/:id', userController.getUser);
router.put('/:id', validate(updateUserSchema), userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
