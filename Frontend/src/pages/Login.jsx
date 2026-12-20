 
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { loginUser } from "../services/authService";

// const Login = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await loginUser(formData);

//       localStorage.setItem("token", response.token);
//       localStorage.setItem("user", JSON.stringify(response.user));

//       navigate("/dashboard", { replace: true });
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           "Login failed. Please check your credentials."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (localStorage.getItem("token")) {
//     return navigate("/dashboard", { replace: true });
//   }

//   return (
//     <div className="min-h-screen w-full bg-gradient-to-br from-[#080B16] via-[#11152A] to-[#17102C] flex items-center justify-center p-4 relative overflow-hidden">

//       {/* Background decorations */}
//       <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-indigo-600/20 blur-[100px] pointer-events-none" />
//       <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none" />

//       {/* Main container */}
//       <div className="relative z-10 w-full max-w-4xl min-h-[480px] grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">

//         {/* Left branding section */}
//         <div className="hidden md:flex flex-col justify-between p-8 lg:p-10 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-900 text-white">

//           <div>
//             <div className="flex items-center gap-2 mb-10">
//               <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center font-bold text-lg">
//                 A
//               </div>

//               <span className="text-xl font-bold tracking-wide">
//                 ApplyTrack
//               </span>
//             </div>

//             <h1 className="text-3xl font-bold leading-tight">
//               Your career.
//               <span className="block text-indigo-200">
//                 Your progress.
//               </span>
//               Your future.
//             </h1>

//             <p className="mt-4 text-sm text-indigo-100 leading-6 max-w-xs">
//               Keep your job search organized, manage applications, and
//               stay focused on achieving your career goals.
//             </p>

//             <div className="mt-7 space-y-3">
//               {[
//                 "Track your job applications",
//                 "Monitor interview progress",
//                 "Manage your career journey",
//               ].map((item, index) => (
//                 <div key={index} className="flex items-center gap-3">
//                   <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">
//                     ✓
//                   </div>
//                   <span className="text-sm text-indigo-100">
//                     {item}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="border-t border-white/20 pt-5">
//             <p className="text-sm text-indigo-100">
//               Every application brings you closer to your next opportunity.
//             </p>
//             <p className="text-xs text-indigo-200 mt-2">
//               Your personal job search workspace.
//             </p>
//           </div>
//         </div>

//         {/* Right login section */}
//         <div className="flex items-center justify-center bg-[#111625]/95 p-6 sm:p-8">

//           <div className="w-full max-w-sm">

//             {/* Mobile logo */}
//             <div className="md:hidden flex items-center justify-center gap-2 mb-6">
//               <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
//                 A
//               </div>

//               <span className="text-xl font-bold text-white">
//                 ApplyTrack
//               </span>
//             </div>

//             <div className="mb-6">
//               <p className="text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-2">
//                 Welcome back
//               </p>

//               <h2 className="text-2xl font-bold text-white">
//                 Sign in to ApplyTrack
//               </h2>

//               <p className="text-gray-400 mt-2 text-sm">
//                 Enter your details to continue.
//               </p>
//             </div>

//             {/* Error message */}
//             {error && (
//               <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
//                 {error}
//               </div>
//             )}

//             {/* Login form */}
//             <form onSubmit={handleSubmit} className="space-y-4">

//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                   Email address
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="you@example.com"
//                   required
//                   autoComplete="email"
//                   className="w-full h-11 px-4 rounded-lg bg-[#1A2233] border border-white/10 text-white text-sm placeholder-gray-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//               </div>

//               {/* Password */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                   Password
//                 </label>

//                 <div className="relative">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Enter your password"
//                     required
//                     autoComplete="current-password"
//                     className="w-full h-11 px-4 pr-16 rounded-lg bg-[#1A2233] border border-white/10 text-white text-sm placeholder-gray-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-400 hover:text-indigo-300"
//                   >
//                     {showPassword ? "Hide" : "Show"}
//                   </button>
//                 </div>
//               </div>

//               {/* Submit button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full h-11 mt-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20"
//               >
//                 {loading ? "Signing in..." : "Sign in"}
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="flex items-center gap-3 my-5">
//               <div className="flex-1 h-px bg-white/10" />
//               <span className="text-xs text-gray-500">OR</span>
//               <div className="flex-1 h-px bg-white/10" />
//             </div>

//             {/* Register link */}
//             <p className="text-center text-sm text-gray-400">
//               Don't have an account?{" "}
//               <Link
//                 to="/register"
//                 className="text-indigo-400 font-semibold hover:text-indigo-300 transition"
//               >
//                 Create account
//               </Link>
//             </p>

//             {/* Footer */}
//             <p className="text-center text-xs text-gray-600 mt-6">
//               © {new Date().getFullYear()} ApplyTrack. All rights reserved.
//             </p>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await loginUser(formData);

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  if (localStorage.getItem("token")) {
    return navigate("/dashboard", { replace: true });
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#080B16] via-[#11152A] to-[#17102C] flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background decorations */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-indigo-600/20 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none" />

      {/* Main container */}
      <div className="relative z-10 w-full max-w-4xl min-h-[480px] grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">

        {/* Left branding section */}
        <div className="hidden md:flex flex-col justify-between p-8 lg:p-10 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-900 text-white">

          <div>
            <div className="flex items-center gap-2 mb-10">
              <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center font-bold text-lg">
                A
              </div>

              <Link
                to="/"
                className="text-xl font-bold tracking-wide text-white hover:text-indigo-200 transition"
              >
                ApplyTrack
              </Link>
            </div>

            <h1 className="text-3xl font-bold leading-tight">
              Your career.
              <span className="block text-indigo-200">
                Your progress.
              </span>
              Your future.
            </h1>

            <p className="mt-4 text-sm text-indigo-100 leading-6 max-w-xs">
              Keep your job search organized, manage applications, and
              stay focused on achieving your career goals.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Track your job applications",
                "Monitor interview progress",
                "Manage your career journey",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">
                    ✓
                  </div>
                  <span className="text-sm text-indigo-100">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/20 pt-5">
            <p className="text-sm text-indigo-100">
              Every application brings you closer to your next opportunity.
            </p>
            <p className="text-xs text-indigo-200 mt-2">
              Your personal job search workspace.
            </p>
          </div>
        </div>

        {/* Right login section */}
        <div className="flex items-center justify-center bg-[#111625]/95 p-6 sm:p-8">

          <div className="w-full max-w-sm">

            {/* Mobile logo */}
            <div className="md:hidden flex items-center justify-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                A
              </div>

              <Link
                to="/"
                className="text-xl font-bold text-white hover:text-indigo-300 transition"
              >
                ApplyTrack
              </Link>
            </div>

            <div className="mb-6">
              <p className="text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-2">
                Welcome back
              </p>

              <h2 className="text-2xl font-bold text-white">
                Sign in to ApplyTrack
              </h2>

              <p className="text-gray-400 mt-2 text-sm">
                Enter your details to continue.
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Login form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Email address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="w-full h-11 px-4 rounded-lg bg-[#1A2233] border border-white/10 text-white text-sm placeholder-gray-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="w-full h-11 px-4 pr-16 rounded-lg bg-[#1A2233] border border-white/10 text-white text-sm placeholder-gray-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-400 hover:text-indigo-300"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 mt-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-gray-500">OR</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Register link */}
            <p className="text-center text-sm text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-indigo-400 font-semibold hover:text-indigo-300 transition"
              >
                Create account
              </Link>
            </p>

            {/* Footer */}
            <p className="text-center text-xs text-gray-600 mt-6">
              © {new Date().getFullYear()} ApplyTrack. All rights reserved.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
