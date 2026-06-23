let categories = [];

exports.createCategory = (req, res) => {
  const category = {
    id: categories.length + 1,
    name: req.body.name,
  };

  categories.push(category);

  res.status(201).json(category);
};

exports.getCategories = (req, res) => {
  res.json(categories);
};

exports.getCategory = (req, res) => {
  const category = categories.find(
    (c) => c.id == req.params.id
  );

  res.json(category);
};

exports.updateCategory = (req, res) => {
  const category = categories.find(
    (c) => c.id == req.params.id
  );

  if (!category)
    return res.status(404).json({
      message: "Category not found",
    });

  category.name = req.body.name;

  res.json(category);
};

exports.deleteCategory = (req, res) => {
  categories = categories.filter(
    (c) => c.id != req.params.id
  );

  res.json({
    message: "Category deleted",
  });
};