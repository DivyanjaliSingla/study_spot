const Settings = require('../models/Settings');

const getSettings = async (req, res) => {
  const { userId } = req.params;

  try {
    const settings = await Settings.findOne({ userId });
    if (!settings) {
      return res.status(404).json({ message: 'Settings not found' });
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

const saveSettings = async (req, res) => {
  const { userId, ...settingsData } = req.body;

  try {
    let settings = await Settings.findOne({ userId });

    if (settings) {
      settings = await Settings.findByIdAndUpdate(
        settings._id,
        { ...settingsData },
        { new: true }
      );
    } else {
      settings = new Settings({ userId, ...settingsData });
      await settings.save();
    }

    res.status(200).json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Error saving settings', error });
  }
};

module.exports = { getSettings, saveSettings };
