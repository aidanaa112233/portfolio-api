const Profile = require('../models/profileModel');

function isValidId(id) {
  return /^\d+$/.test(id) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) > 0 &&
    Number(id) <= 2147483647;
}

async function getProfiles(req, res, next) {
  try {
    const profiles = await Profile.getAll(req.query.title);
    res.status(200).json(profiles);
  } catch (error) {
    next(error);
  }
}

async function getProfile(req, res, next) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        error: 'Invalid profile ID'
      });
    }

    const profile = await Profile.getById(
      Number(req.params.id)
    );

    if (!profile) {
      return res.status(404).json({
        error: 'Profile not found'
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
}

async function createProfile(req, res, next) {
  try {
    const profile = await Profile.create(req.body);
    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        error: 'Invalid profile ID'
      });
    }

    const profile = await Profile.update(
      Number(req.params.id),
      req.body
    );

    if (!profile) {
      return res.status(404).json({
        error: 'Profile not found'
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
}

async function deleteProfile(req, res, next) {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        error: 'Invalid profile ID'
      });
    }

    const profile = await Profile.remove(
      Number(req.params.id)
    );

    if (!profile) {
      return res.status(404).json({
        error: 'Profile not found'
      });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile
};