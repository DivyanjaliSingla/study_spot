const Class = require('../models/Class');

const getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch classes.' });
  }
};

const getClassById = async (req, res) => {
  try {
    const classData = await Class.findById(req.params.id); 
    if (!classData) return res.status(404).json({ message: "Class not found" });
    res.json(classData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllClasses, getClassById };
