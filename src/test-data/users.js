require('dotenv').config();

module.exports = {
  standard: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  lockedOut: {
    username: process.env.LOCKED_OUT_USER || 'locked_out_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  problem: {
    username: process.env.PROBLEM_USER || 'problem_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  performanceGlitch: {
    username: process.env.PERFORMANCE_GLITCH_USER || 'performance_glitch_user',
    password: process.env.PASSWORD || 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user_xyz',
    password: 'wrong_password_xyz',
  },
};
