import { useState } from "react";

export default function LoginModalButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Green rectangular Login button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-none transition cursor-pointer"
      >
        Login
      </button>

      {/* Popup Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-lg bg-white p-6 text-gray-900 shadow-xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 text-xl leading-none cursor-pointer"
            >
              &times;
            </button>

            <h2 className="text-xl font-bold text-center mb-5">
              Log in to Summarist
            </h2>

            {/* Guest login */}
            <button
              type="button"
              className="w-full py-2.5 px-4 rounded bg-emerald-950 hover:bg-emerald-900 text-white font-medium transition cursor-pointer"
            >
              Login as a Guest
            </button>

            <div className="my-3 text-center text-sm text-gray-500">or</div>

            {/* Google login */}
            <button
              type="button"
              className="w-full py-2.5 px-4 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium transition cursor-pointer"
            >
              Login with Google
            </button>

            <div className="my-4 text-center text-sm text-gray-500">or</div>

            {/* Email & Password form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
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
                  placeholder="Password"
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded bg-green-600 hover:bg-green-700 text-white font-medium transition cursor-pointer"
              >
                Login
              </button>
            </form>

            {/* Footer links */}
            <div className="mt-4 text-center space-y-2 text-sm">
              <div>
                <button
                  type="button"
                  className="text-green-700 hover:underline cursor-pointer"
                >
                  Forgot your password?
                </button>
              </div>
              <div className="bg-gray-100 py-2.5 rounded text-green-700 font-medium">
                <button type="button" className="hover:underline cursor-pointer">
                  Don&apos;t have an account?
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

 