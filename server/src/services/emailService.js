// Placeholder for email service
export const sendEmail = async (to, subject, body) => {
  try {
    console.log(`📧 Email would be sent to: ${to}`);
    console.log(`Subject: ${subject}`);
    // TODO: Implement actual email service (NodeMailer, SendGrid, etc.)
    return true;
  } catch (error) {
    console.error('Email service error:', error);
    return false;
  }
};

export const sendWelcomeEmail = async (email, name) => {
  return sendEmail(
    email,
    'Welcome to Interview.AI',
    `Hello ${name}, Welcome to Interview.AI!`
  );
};

export const sendResetPasswordEmail = async (email, resetLink) => {
  return sendEmail(
    email,
    'Reset Your Password',
    `Click here to reset: ${resetLink}`
  );
};