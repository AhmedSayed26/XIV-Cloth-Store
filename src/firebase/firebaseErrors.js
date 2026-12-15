export function getFirebaseErrorMessage(error) {
  const errorMessages = {
    "auth/invalid-credential": "Invalid email or password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/email-already-in-use": "This email is already registered.",
    "auth/email-not-verified":
      "Your email is not verified. We sent another verification link; check your inbox before logging in.",
    "auth/weak-password": "Password should be at least 8 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed": "Network error. Check your connection.",
  };

  return errorMessages[error.code] || "Something went wrong. Please try again.";
}
