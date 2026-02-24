import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';
import companiesData from '../data/companiesData.js';
import User from '../models/User.js';

export const getCompanies = asyncHandler(async (req, res) => {
  const companies = Object.keys(companiesData).map((key) => ({
    id: companiesData[key].id,
    name: companiesData[key].name,
    logo: companiesData[key].logo,
    description: companiesData[key].description,
    focus: companiesData[key].focus,
    difficulty: companiesData[key].difficulty,
    averagePackage: companiesData[key].averagePackage,
  }));

  res.status(200).json(
    formatResponse(true, 'Companies retrieved successfully', companies, 200)
  );
});

export const getCompanyDetail = asyncHandler(async (req, res) => {
  const { companyId } = req.params;

  const company = companiesData[companyId];
  if (!company) {
    throw new NotFoundError('Company not found');
  }

  res.status(200).json(
    formatResponse(true, 'Company details retrieved', company, 200)
  );
});

export const addTargetCompany = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { companyId } = req.body;

  const company = companiesData[companyId];
  if (!company) {
    throw new NotFoundError('Company not found');
  }

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  if (!user.preferences.targetCompanies.includes(companyId)) {
    user.preferences.targetCompanies.push(companyId);
    await user.save();
  }

  res.status(200).json(
    formatResponse(true, 'Company added to targets', user.preferences.targetCompanies, 200)
  );
});

export const removeTargetCompany = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { companyId } = req.body;

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  user.preferences.targetCompanies = user.preferences.targetCompanies.filter(
    (id) => id !== companyId
  );
  await user.save();

  res.status(200).json(
    formatResponse(true, 'Company removed from targets', user.preferences.targetCompanies, 200)
  );
});

export const getCompanyStats = asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { companyId } = req.params;

  const company = companiesData[companyId];
  if (!company) {
    throw new NotFoundError('Company not found');
  }

  // For now, returning mock stats
  const stats = {
    companyName: company.name,
    selectionRate: '45%',
    averagePackage: company.averagePackage,
    roundsConducted: company.interviewRounds.length,
    estimatedTime: company.prepTime,
    yourProgress: {
      interviewsGiven: 0,
      interviewsCleared: 0,
      averageScore: 0,
    },
  };

  res.status(200).json(
    formatResponse(true, 'Company stats retrieved', stats, 200)
  );
});

export default {
  getCompanies,
  getCompanyDetail,
  addTargetCompany,
  removeTargetCompany,
  getCompanyStats,
};