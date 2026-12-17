export default function LoginModalSkeleton({ showModal = false, isSignUp = false }) {
  return (
    <>
      {/* Trigger Button Skeleton */}
      <div className="h-[44px] w-[88px] animate-pulse bg-gray-300" />

      {/* Popup Modal Skeleton */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            {/* Close button placeholder */}
            <div className="absolute right-4 top-4 h-5 w-5 animate-pulse rounded bg-gray-200" />

            {/* Modal Title */}
            <div className="mx-auto mb-5 h-7 w-48 animate-pulse rounded bg-gray-200" />

            {/* Guest Login Button (Login view only) */}
            {!isSignUp && (
              <>
                <div className="h-[44px] w-full animate-pulse rounded bg-gray-200" />
                <div className="mx-auto my-3 h-4 w-6 animate-pulse rounded bg-gray-200" />
              </>
            )}

            {/* Google Login Button */}
            <div className="h-[44px] w-full animate-pulse rounded bg-gray-200" />

            <div className="mx-auto my-4 h-4 w-6 animate-pulse rounded bg-gray-200" />

            {/* Email & Password Form */}
            <div className="space-y-4">
              <div>
                <div className="mb-1 h-5 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-[38px] w-full animate-pulse rounded bg-gray-200" />
              </div>

              <div>
                <div className="mb-1 h-5 w-20 animate-pulse rounded bg-gray-200" />
                <div className="h-[38px] w-full animate-pulse rounded bg-gray-200" />
              </div>

              {/* Submit Button */}
              <div className="h-[44px] w-full animate-pulse rounded bg-gray-200" />
              <span className="animate-pulse">Loading, please wait...</span>
            </div>

            {/* Footer Links */}
            <div className="mt-4 space-y-2">
              {!isSignUp && (
                <div className="mx-auto h-5 w-36 animate-pulse rounded bg-gray-200" />
              )}
              <div className="h-[40px] w-full animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
