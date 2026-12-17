import { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth, googleProvider } from '/src/firebase/login-info.jsx';
import googleLogo from "/assets/google-logo.png";
import LoginModalSkeleton from "./skeleton";

export default function LoginModalButton({ isOpen, onOpen, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

   const REDIRECT_URL = "https://summarist.vercel.app/for-you";

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setError("");
    setMessage("");
  };

  const handleClose = () => {
    resetForm();
    setIsSignUp(false);
    onClose();
  };

   const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);


    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      window.location.href = REDIRECT_URL; 
    } catch (err) {
      setError(formatError(err));
      setLoading(false);
    }
  };

   const formatError = (err) => {
    const code = err.code || "";
    if (code.includes("invalid-email")) return "Please enter a valid email address.";
    if (code.includes("user-not-found") || code.includes("invalid-credential"))
      return "Invalid email or password.";
    if (code.includes("wrong-password")) return "Incorrect password.";
    if (code.includes("email-already-in-use")) return "An account with this email already exists.";
    if (code.includes("weak-password")) return "Password should be at least 6 characters.";
    return err.message;
  };

 
  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      window.location.href = REDIRECT_URL;
      handleClose();
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Guest (Anonymous) Login
  const handleGuestLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await signInAnonymously(auth);
      window.location.href = REDIRECT_URL;
      handleClose();
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  // Password Reset
  const handleForgotPassword = async () => {
    if (!email) {
      setError("Enter your email address above first to reset your password.");
      return;
    }
    setError("");
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent! Check your inbox.");
    } catch (err) {
      setError(formatError(err));
    }
  };

  return (
    <>
      {/* Green rectangular Login button */}
      <button
        type="button"
        onClick={onOpen}
        className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-none transition cursor-pointer"
      >
        Login
      </button>

      {/* Popup Modal */}
       {isOpen && (
  loading ? (
    <LoginModalSkeleton showModal={true} isSignUp={isSignUp} />
  ) : (  
        <div
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-lg bg-white p-6 text-gray-900 shadow-xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 text-xl leading-none cursor-pointer"
            >
              &times;
            </button>

            <h2 className="text-xl font-bold text-center mb-5">
              {isSignUp ? "Sign up to Summarist" : "Log in to Summarist"}
            </h2>

            {/* Error or Success Alert */}
            {error && (
              <div className="mb-4 rounded bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
                {error}
              </div>
            )}
            {message && (
              <div className="mb-4 rounded bg-green-50 border border-green-200 px-3 py-2 text-sm text-green-700">
                {message}
              </div>
            )}

            {/* Guest login (shown on Login view) */}
            {!isSignUp && (
              <>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGuestLogin}
                  className="w-full py-2.5 px-4 rounded bg-emerald-950 hover:bg-emerald-900 text-white font-medium transition cursor-pointer disabled:opacity-50"
                >
                  Login as a Guest
                </button>

                <div className="my-3 text-center text-sm text-gray-500">or</div>
              </>
            )}

            {/* Google login */}
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleLogin}
              className="relative flex items-center justify-center w-full py-2.5 px-4 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium transition cursor-pointer disabled:opacity-50"
            >
              <div className="absolute left-1.5 flex items-center justify-center w-8 h-8 bg-white rounded-sm">
                <img
                  src={googleLogo}
                  alt="Google logo"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <span>{isSignUp ? "Sign up with Google" : "Login with Google"}</span>
            </button>

            <div className="my-4 text-center text-sm text-gray-500">or</div>

            {/* Email & Password form */}
            <form onSubmit={handleEmailAuth} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded bg-green-600 hover:bg-green-700 text-white font-medium transition cursor-pointer disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : isSignUp
                  ? "Sign up"
                  : "Login"}
              </button>
            </form>

            {/* Footer links */}
            <div className="mt-4 text-center space-y-2 text-sm">
              {!isSignUp && (
                <div>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-green-700 hover:underline cursor-pointer"
                  >
                    Forgot your password?
                  </button>
                </div>
              )}

              <div className="bg-gray-100 py-2.5 rounded text-green-700 font-medium">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp((prev) => !prev);
                    setError("");
                    setMessage("");
                  }}
                  className="hover:underline cursor-pointer"
                >
                  {isSignUp
                    ? "Already have an account?"
                    : "Don't have an account?"}
                </button>
              </div>
            </div>
          </div>
        </div>
        )
      )}
    </>
  );
}
