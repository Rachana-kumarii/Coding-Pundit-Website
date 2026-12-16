export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f5] px-5 py-10">
      <div className="w-full max-w-[450px] rounded-2xl bg-white p-8 shadow-lg sm:p-10">
        {/* Logo */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#166534] text-3xl font-bold text-white">
            N
          </div>
        </div>

        <h1 className="text-center text-2xl font-bold text-gray-900">NIT AP Coding Club</h1>

        <p className="mb-8 mt-2 text-center text-sm text-gray-500">
          Login to your Coding Club account
        </p>

        <form className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <span className="text-sm font-medium text-gray-500">
              Forgot Password? (Coming soon)
            </span>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-[#166534] py-3 font-semibold text-white transition hover:bg-[#14532d] focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs font-medium text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Signup Link */}
        <p className="text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <a
            href="/signup"
            className="font-semibold text-[#166534] hover:text-[#14532d] hover:underline"
          >
            Create Account
          </a>
        </p>
      </div>
    </div>
  );
}
