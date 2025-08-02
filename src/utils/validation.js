import { VALIDATION_RULES } from './constants';

// Email validation
export const validateEmail = (email) => {
  if (!email) {
    return 'Email is required';
  }
  
  if (!VALIDATION_RULES.EMAIL.pattern.test(email)) {
    return 'Please enter a valid email address';
  }
  
  return null;
};

// Password validation
export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  
  if (password.length < VALIDATION_RULES.PASSWORD.minLength) {
    return `Password must be at least ${VALIDATION_RULES.PASSWORD.minLength} characters`;
  }
  
  if (password.length > VALIDATION_RULES.PASSWORD.maxLength) {
    return `Password must be less than ${VALIDATION_RULES.PASSWORD.maxLength} characters`;
  }
  
  return null;
};

// Username validation
export const validateUsername = (username) => {
  if (!username) {
    return 'Username is required';
  }
  
  if (username.length < VALIDATION_RULES.USERNAME.minLength) {
    return `Username must be at least ${VALIDATION_RULES.USERNAME.minLength} characters`;
  }
  
  if (username.length > VALIDATION_RULES.USERNAME.maxLength) {
    return `Username must be less than ${VALIDATION_RULES.USERNAME.maxLength} characters`;
  }
  
  if (!VALIDATION_RULES.USERNAME.pattern.test(username)) {
    return 'Username can only contain letters, numbers, and underscores';
  }
  
  return null;
};

// Bio validation
export const validateBio = (bio) => {
  if (bio && bio.length > VALIDATION_RULES.BIO.maxLength) {
    return `Bio must be less than ${VALIDATION_RULES.BIO.maxLength} characters`;
  }
  
  return null;
};

// Tweet text validation
export const validateTweetText = (text) => {
  if (!text || !text.trim()) {
    return 'Tweet text is required';
  }
  
  if (text.length > 280) {
    return 'Tweet must be 280 characters or less';
  }
  
  return null;
};

// Confirm password validation
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  
  return null;
};

// Form validation helper
export const validateForm = (values, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const value = values[field];
    const rule = rules[field];
    
    if (rule.required && !value) {
      errors[field] = `${field} is required`;
      return;
    }
    
    if (value) {
      // Email validation
      if (rule.type === 'email') {
        const emailError = validateEmail(value);
        if (emailError) {
          errors[field] = emailError;
        }
      }
      
      // Password validation
      if (rule.type === 'password') {
        const passwordError = validatePassword(value);
        if (passwordError) {
          errors[field] = passwordError;
        }
      }
      
      // Username validation
      if (rule.type === 'username') {
        const usernameError = validateUsername(value);
        if (usernameError) {
          errors[field] = usernameError;
        }
      }
      
      // Min length validation
      if (rule.minLength && value.length < rule.minLength) {
        errors[field] = `${field} must be at least ${rule.minLength} characters`;
      }
      
      // Max length validation
      if (rule.maxLength && value.length > rule.maxLength) {
        errors[field] = `${field} must be less than ${rule.maxLength} characters`;
      }
      
      // Pattern validation
      if (rule.pattern && !rule.pattern.test(value)) {
        errors[field] = rule.message || `${field} format is invalid`;
      }
    }
  });
  
  return errors;
};

// Login form validation rules
export const loginValidationRules = {
  email: {
    required: true,
    type: 'email',
  },
  password: {
    required: true,
    type: 'password',
  },
};

// Signup form validation rules
export const signupValidationRules = {
  email: {
    required: true,
    type: 'email',
  },
  username: {
    required: true,
    type: 'username',
  },
  password: {
    required: true,
    type: 'password',
  },
  confirmPassword: {
    required: true,
  },
  bio: {
    maxLength: VALIDATION_RULES.BIO.maxLength,
  },
};

// Tweet form validation rules
export const tweetValidationRules = {
  text: {
    required: true,
    maxLength: 280,
  },
}; 