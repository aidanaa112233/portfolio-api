const Profile = require('../models/profileModel');

function handleError(res, error) {
  console.error(error);

  if (error.code === '23505') {
    return res.status(409).json({
      error: 'Email already exists'
    });
  }

  return res.status(500).json({
    error: 'Internal server error'
  });
}

async function getProfiles(req, res) {
  try {
    const profiles = await Profile.getAll();
    res.status(200).json(profiles);
  } catch (error) {
    handleError(res, error);
  }
}

async function getProfile(req, res) {
  try {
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
    handleError(res, error);
  }
}

async function createProfile(req, res) {
  try {
    const profile = await Profile.create(req.body);
    res.status(201).json(profile);
  } catch (error) {
    handleError(res, error);
  }
}

async function updateProfile(req, res) {
  try {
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
    handleError(res, error);
  }
}

async function deleteProfile(req, res) {
  try {
    const profile = await Profile.remove(
      Number(req.params.id)
    );

    if (!profile) {
      return res.status(404).json({
        error: 'Profile not found'
      });
    }

    res.status(200).json({
      message: 'Profile deleted successfully'
    });
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile
};