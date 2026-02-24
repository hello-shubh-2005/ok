import { formatResponse, asyncHandler } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';

// Interview resources data
const resourcesData = {
  'programming-languages': [
    {
      id: 'java-interview',
      title: 'Java Interview Questions & Answers',
      description: 'Comprehensive guide to Java interviews',
      difficulty: 'Intermediate',
      pages: 45,
      tags: ['Java', 'OOP', 'Collections'],
      filePath: '/resources/java-interview.pdf',
      downloadCount: 1250,
    },
    {
      id: 'javascript-100',
      title: '100 JavaScript Questions',
      description: 'Essential JavaScript concepts for interviews',
      difficulty: 'Intermediate',
      pages: 38,
      tags: ['JavaScript', 'ES6', 'Frontend'],
      filePath: '/resources/javascript-100.pdf',
      downloadCount: 2100,
    },
    {
      id: 'python-interview',
      title: 'Python Interview Guide',
      description: 'Python-specific interview preparation',
      difficulty: 'Beginner',
      pages: 32,
      tags: ['Python', 'Data Science'],
      filePath: '/resources/python-interview.pdf',
      downloadCount: 1800,
    },
  ],
  'backend-frameworks': [
    {
      id: 'nodejs-interview',
      title: 'Node.js Interview Q&A',
      description: 'Backend development with Node.js',
      difficulty: 'Advanced',
      pages: 50,
      tags: ['Node.js', 'Express', 'Backend'],
      filePath: '/resources/nodejs-interview.pdf',
      downloadCount: 950,
    },
    {
      id: 'mongodb-guide',
      title: 'MongoDB Interview Guide',
      description: 'NoSQL database concepts and practice',
      difficulty: 'Intermediate',
      pages: 35,
      tags: ['MongoDB', 'NoSQL', 'Database'],
      filePath: '/resources/mongodb-guide.pdf',
      downloadCount: 820,
    },
  ],
  'databases-sql': [
    {
      id: 'sql-cheatsheet',
      title: 'SQL Cheat Sheet',
      description: 'Quick SQL reference and common queries',
      difficulty: 'Beginner',
      pages: 20,
      tags: ['SQL', 'Database', 'Queries'],
      filePath: '/resources/sql-cheatsheet.pdf',
      downloadCount: 3200,
    },
    {
      id: 'dbms-interview',
      title: 'DBMS Interview Questions',
      description: 'Database Management System concepts',
      difficulty: 'Intermediate',
      pages: 40,
      tags: ['DBMS', 'Database Design'],
      filePath: '/resources/dbms-interview.pdf',
      downloadCount: 1100,
    },
  ],
  'dsa-coding': [
    {
      id: 'cracking-coding',
      title: 'Cracking the Coding Interview',
      description: 'Definitive guide to coding interviews',
      difficulty: 'Advanced',
      pages: 450,
      tags: ['DSA', 'Coding', 'Algorithms'],
      filePath: '/resources/cracking-coding.pdf',
      downloadCount: 2500,
    },
    {
      id: 'dsa-practice',
      title: 'DSA Practice Problems',
      description: '200+ Data Structures & Algorithms problems',
      difficulty: 'Intermediate',
      pages: 150,
      tags: ['DSA', 'Algorithms', 'Data Structures'],
      filePath: '/resources/dsa-practice.pdf',
      downloadCount: 1900,
    },
  ],
};

export const getResourceCategories = asyncHandler(async (req, res) => {
  const categories = Object.keys(resourcesData).map((key) => ({
    id: key,
    name: formatCategoryName(key),
    resourceCount: resourcesData[key].length,
    icon: getCategoryIcon(key),
  }));

  res.status(200).json(
    formatResponse(
      true,
      'Resource categories retrieved',
      categories,
      200
    )
  );
});

export const getCategoryResources = asyncHandler(async (req, res) => {
  const { category } = req.params;

  if (!resourcesData[category]) {
    throw new NotFoundError('Category not found');
  }

  res.status(200).json(
    formatResponse(
      true,
      'Resources retrieved',
      resourcesData[category],
      200
    )
  );
});

export const getResourceDetail = asyncHandler(async (req, res) => {
  const { category, resourceId } = req.params;

  if (!resourcesData[category]) {
    throw new NotFoundError('Category not found');
  }

  const resource = resourcesData[category].find((r) => r.id === resourceId);
  if (!resource) {
    throw new NotFoundError('Resource not found');
  }

  res.status(200).json(
    formatResponse(
      true,
      'Resource details retrieved',
      resource,
      200
    )
  );
});

export const getAllResources = asyncHandler(async (req, res) => {
  const { search, difficulty, sort = 'downloads' } = req.query;

  let allResources = [];

  Object.values(resourcesData).forEach((catResources) => {
    allResources = [...allResources, ...catResources];
  });

  // Filter by difficulty
  if (difficulty) {
    allResources = allResources.filter((r) => r.difficulty === difficulty);
  }

  // Search
  if (search) {
    const searchLower = search.toLowerCase();
    allResources = allResources.filter(
      (r) =>
        r.title.toLowerCase().includes(searchLower) ||
        r.description.toLowerCase().includes(searchLower) ||
        r.tags.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  }

  // Sort
  if (sort === 'downloads') {
    allResources.sort((a, b) => b.downloadCount - a.downloadCount);
  } else if (sort === 'latest') {
    allResources.sort((a, b) => b.id.localeCompare(a.id));
  }

  res.status(200).json(
    formatResponse(
      true,
      'All resources retrieved',
      allResources,
      200
    )
  );
});

// Helpers
function formatCategoryName(key) {
  return key
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getCategoryIcon(key) {
  const icons = {
    'programming-languages': 'Code',
    'backend-frameworks': 'Server',
    'databases-sql': 'Database',
    'dsa-coding': 'Layers',
    'web-development': 'Globe',
    'comprehensive-general': 'BookOpen',
  };
  return icons[key] || 'File';
}

export default {
  getResourceCategories,
  getCategoryResources,
  getResourceDetail,
  getAllResources,
};