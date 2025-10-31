const Signup = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
      {/* Logo at top-left */}
      <div className="absolute top-6 left-6 z-10">
        <img src="logo.png" alt="Logo" className="w-12 h-12" />
      </div>

      {/* Center Card */}
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-4xl">
        {/* Left Illustration */}
        <div className="md:w-1/2 flex items-center bg-white">
          <img
            src="signup.png"
            alt="Construction Illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="md:w-1/2 flex flex-col justify-center items-center p-10">
          <div className="w-full max-w-sm">
            <h2 className="text-3xl font-semibold text-center mb-6 text-[#0b2545]">
              Sign up
            </h2>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300" />
                <span>I have read the Terms of Service</span>
              </label>

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-md text-base font-medium transition-all duration-300"
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
