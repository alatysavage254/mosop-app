import mongoose from 'mongoose';

// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// ObjectId validation
export const validateObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Trim string fields
export const trimFields = (obj, fields) => {
  const trimmed = { ...obj };
  fields.forEach(field => {
    if (trimmed[field] && typeof trimmed[field] === 'string') {
      trimmed[field] = trimmed[field].trim();
    }
  });
  return trimmed;
};

// Validate enum value
export const validateEnum = (value, allowedValues) => {
  return allowedValues.includes(value);
};
