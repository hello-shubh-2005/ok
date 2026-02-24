export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

export const validateCGPA = (cgpa) => {
  const numCgpa = parseFloat(cgpa);
  return !isNaN(numCgpa) && numCgpa >= 0 && numCgpa <= 10;
};

export const createValidationSchema = (schema) => {
  return (values) => {
    const errors = {};

    Object.keys(schema).forEach((field) => {
      const rule = schema[field];
      const value = values[field];

      if (rule.required && (!value || value.trim() === '')) {
        errors[field] = `${rule.label || field} is required`;
      } else if (rule.type === 'email' && value && !validateEmail(value)) {
        errors[field] = 'Invalid email address';
      } else if (rule.type === 'password' && value && !validatePassword(value)) {
        errors[field] = 'Password must be at least 6 characters';
      } else if (rule.type === 'url' && value && !validateUrl(value)) {
        errors[field] = 'Invalid URL';
      } else if (rule.type === 'phone' && value && !validatePhoneNumber(value)) {
        errors[field] = 'Invalid phone number';
      } else if (rule.type === 'cgpa' && value && !validateCGPA(value)) {
        errors[field] = 'CGPA must be between 0 and 10';
      } else if (rule.minLength && value && value.length < rule.minLength) {
        errors[field] = `${rule.label || field} must be at least ${rule.minLength} characters`;
      } else if (rule.maxLength && value && value.length > rule.maxLength) {
        errors[field] = `${rule.label || field} must be at most ${rule.maxLength} characters`;
      } else if (rule.custom && !rule.custom(value)) {
        errors[field] = rule.message || 'Invalid input';
      }
    });

    return errors;
  };
};

export default {
  validateEmail,
  validatePassword,
  validateName,
  validateUrl,
  validatePhoneNumber,
  validateCGPA,
  createValidationSchema,
};