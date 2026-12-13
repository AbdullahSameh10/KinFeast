export const passwordReset = {
  forgotTitle: "Forgot your password?",
  forgotSubtitle:
    "Enter the email on your account and we will send you a link to choose a new one.",
  email: "Email address",
  emailPlaceholder: "you@example.com",
  sendLink: "Send reset link",
  sending: "Sending...",
  sentTitle: "Check your inbox",
  sentText:
    "If that email has a KinFeast account, a reset link is on its way. The link works once and expires in 15 minutes.",
  backToLogin: "Back to sign in",
  notConfigured:
    "Email sending is not set up on this site yet, so no message was sent. Please contact us instead.",
  sendFailed: "We could not send the email. Try again in a moment.",
  invalidEmail: "Enter a valid email address.",
} as const;

export const passwordResetMore = {
  resetTitle: "Choose a new password",
  resetSubtitle: "Pick something at least 8 characters long.",
  newPassword: "New password",
  confirmPassword: "Confirm new password",
  savePassword: "Save new password",
  saving: "Saving...",
  resetDoneTitle: "Password changed",
  resetDoneText: "You can sign in with your new password now.",
  resetFailed: "This reset link is invalid or has expired. Ask for a new one.",
  passwordShort: "Use at least 8 characters.",
  passwordsDiffer: "The two passwords do not match.",
  missingToken: "This link is incomplete. Open the link from your email again.",
  verifyChecking: "Confirming your email...",
  verifyDoneTitle: "Email confirmed",
  verifyDoneText: "Thanks, your address is confirmed.",
  verifyFailedTitle: "We could not confirm this link",
  verifyFailedText:
    "It may have expired or already been used. You can ask for a new confirmation email from your account settings.",
  signIn: "Sign in",
} as const;
