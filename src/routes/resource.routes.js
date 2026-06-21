const express = require('express');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');

const createResourceRouter = (schema, controller) => {
  const router = express.Router();
  router.use(authenticate);
  router.post('/', validate(schema), controller.create);
  router.get('/', controller.list);
  router.get('/:id', controller.getById);
  router.put('/:id', validate(schema), controller.update);
  router.delete('/:id', controller.remove);
  return router;
};

module.exports = createResourceRouter;
