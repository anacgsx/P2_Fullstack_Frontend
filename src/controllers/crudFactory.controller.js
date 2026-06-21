const asyncHandler = require('../utils/asyncHandler');
const { sanitizePayload } = require('../utils/sanitize');

const createCrudController = (Model, resourceName) => ({
  create: asyncHandler(async (req, res) => {
    const created = await Model.create(sanitizePayload(req.body));
    return res.status(201).json(created);
  }),

  list: asyncHandler(async (req, res) => {
    const items = await Model.find().sort({ createdAt: -1 });
    return res.json(items);
  }),

  getById: asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) return res.status(404).json({ error: `${resourceName} não encontrado.` });
    return res.json(item);
  }),

  update: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(
      req.params.id,
      sanitizePayload(req.body),
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: `${resourceName} não encontrado.` });
    return res.json(item);
  }),

  remove: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: `${resourceName} não encontrado.` });
    return res.json({ message: `${resourceName} removido com sucesso.`, item });
  })
});

module.exports = createCrudController;
