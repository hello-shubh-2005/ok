import PlacementDrive from '../models/PlacementDrive.js';
import User from '../models/User.js';
import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';

export const getPlacementDrives = asyncHandler(async (req, res) => {
  const {
    status,
    company,
    sortBy = 'postedAt',
    order = -1,
    page = 1,
    limit = 10,
  } = req.query;

  const query = {};
  if (status) query.status = status;
  if (company) query.company = new RegExp(company, 'i');

  const skip = (page - 1) * limit;

  const drives = await PlacementDrive.find(query)
    .sort({ [sortBy]: parseInt(order) })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await PlacementDrive.countDocuments(query);

  res.status(200).json(
    formatResponse(
      true,
      'Placement drives retrieved',
      {
        drives: drives.map(formatDriveResponse),
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: drives.length,
          total_items: total,
        },
      },
      200
    )
  );
});

export const getDriveDetail = asyncHandler(async (req, res) => {
  const { driveId } = req.params;

  const drive = await PlacementDrive.findById(driveId);
  if (!drive) {
    throw new NotFoundError('Placement drive not found');
  }

  res.status(200).json(
    formatResponse(
      true,
      'Drive details retrieved',
      formatDriveResponse(drive),
      200
    )
  );
});

export const checkEligibility = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { driveId } = req.params;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  const drive = await PlacementDrive.findById(driveId);
  if (!drive) {
    throw new NotFoundError('Drive not found');
  }

  const eligibility = checkUserEligibility(user, drive);

  res.status(200).json(
    formatResponse(
      true,
      'Eligibility checked',
      eligibility,
      200
    )
  );
});

export const getAppliedDrives = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { page = 1, limit = 10 } = req.query;

  const skip = (page - 1) * limit;

  const user = await User.findById(userId).populate({
    path: 'appliedDrives',
    options: { skip, limit, sort: { appliedAt: -1 } },
  });

  const total = user?.appliedDrives?.length || 0;

  res.status(200).json(
    formatResponse(
      true,
      'Applied drives retrieved',
      {
        drives: user?.appliedDrives || [],
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: user?.appliedDrives?.length || 0,
          total_items: total,
        },
      },
      200
    )
  );
});

export const applyForDrive = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { driveId } = req.params;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  const drive = await PlacementDrive.findById(driveId);
  if (!drive) {
    throw new NotFoundError('Drive not found');
  }

  // Check eligibility
  const eligibility = checkUserEligibility(user, drive);
  if (!eligibility.isEligible) {
    throw new ValidationError(
      `Not eligible: ${eligibility.reasons.join(', ')}`
    );
  }

  // Check if already applied
  if (user.appliedDrives?.includes(driveId)) {
    throw new ValidationError('Already applied for this drive');
  }

  // Add to applied drives
  if (!user.appliedDrives) {
    user.appliedDrives = [];
  }
  user.appliedDrives.push({
    drive: driveId,
    appliedAt: new Date(),
    status: 'applied',
  });

  await user.save();

  res.status(200).json(
    formatResponse(true, 'Application submitted successfully', {}, 200)
  );
});

export const getCompanyDrives = asyncHandler(async (req, res) => {
  const { company } = req.params;

  const drives = await PlacementDrive.find({
    company: new RegExp(company, 'i'),
  }).sort({ postedAt: -1 });

  res.status(200).json(
    formatResponse(
      true,
      'Company drives retrieved',
      drives.map(formatDriveResponse),
      200
    )
  );
});

export const getUpcomingDrives = asyncHandler(async (req, res) => {
  const { days = 30 } = req.query;

  const date = new Date();
  date.setDate(date.getDate() + parseInt(days));

  const drives = await PlacementDrive.find({
    applicationDeadline: { $lte: date, $gte: new Date() },
    status: { $in: ['Open', 'Closing Soon'] },
  }).sort({ applicationDeadline: 1 });

  res.status(200).json(
    formatResponse(
      true,
      'Upcoming drives retrieved',
      drives.map(formatDriveResponse),
      200
    )
  );
});

// Helper: Check user eligibility
function checkUserEligibility(user, drive) {
  let isEligible = true;
  const reasons = [];

  // Check CGPA
  if (drive.eligibility.cgpa && user.cgpa < drive.eligibility.cgpa) {
    isEligible = false;
    reasons.push(
      `CGPA requirement: ${drive.eligibility.cgpa} (Your CGPA: ${user.cgpa})`
    );
  }

  // Check branch
  if (
    drive.eligibility.branches?.length > 0 &&
    !drive.eligibility.branches.includes(user.branch)
  ) {
    isEligible = false;
    reasons.push(
      `Branch requirement: ${drive.eligibility.branches.join(', ')}`
    );
  }

  // Check graduation year
  if (
    drive.eligibility.yearOfPassing?.length > 0 &&
    !drive.eligibility.yearOfPassing.includes(user.yearOfPassing)
  ) {
    isEligible = false;
    reasons.push(
      `Year of passing requirement: ${drive.eligibility.yearOfPassing.join(', ')}`
    );
  }

  return {
    isEligible,
    reasons:
      isEligible ? ['You are eligible for this drive'] : reasons,
  };
}

// Helper: Format drive response
function formatDriveResponse(drive) {
  return {
    id: drive._id,
    company: drive.company,
    role: drive.role,
    location: drive.location,
    package: drive.package,
    eligibility: drive.eligibility,
    applicationDeadline: drive.applicationDeadline,
    status: drive.status,
    postedAt: drive.postedAt,
    selectionProcess: drive.selectionProcess,
  };
}

export default {
  getPlacementDrives,
  getDriveDetail,
  checkEligibility,
  getAppliedDrives,
  applyForDrive,
  getCompanyDrives,
  getUpcomingDrives,
};