// import React, { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { z } from 'zod';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { useNavigate } from 'react-router-dom';

// const loginSchema = z.object({
//   email: z.string().email({ message: 'Please enter a valid email' }),
//   password: z
//     .string()
//     .min(6, { message: 'Password must be at least 6 characters' }),
// });

// const resetSchema = z.object({
//   email: z.string().email({ message: 'Please enter a valid email address' }),
// });

// type LoginForm = z.infer<typeof loginSchema>;
// type ResetForm = z.infer<typeof resetSchema>;

// // RotatingWords component (optional - you can customize this text for user login)
// const RotatingWords = () => {
//   const changingWords = [
//     'Next label',
//     'Next Generation',
//     'Next Expectation',
//     'Next Vision',
//   ];
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % changingWords.length);
//     }, 1500);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <h1 className="text-5xl md:text-4xl font-bold mb-4 text-white">
//       Welcome to <span className="text-blue-500">{changingWords[index]}</span>{' '}
//       Portal
//     </h1>
//   );
// };

// const UserLogin = () => {
//   const navigate = useNavigate();
//   const [showResetForm, setShowResetForm] = useState(false);

//   const {
//     register: loginRegister,
//     handleSubmit: handleLoginSubmit,
//     formState: { errors: loginErrors },
//   } = useForm<LoginForm>({
//     resolver: zodResolver(loginSchema),
//   });

//   const {
//     register: resetRegister,
//     handleSubmit: handleResetSubmit,
//     formState: { errors: resetErrors },
//   } = useForm<ResetForm>({
//     resolver: zodResolver(resetSchema),
//   });

//   const onLoginSubmit = (data: LoginForm) => {
//     // Replace with your user credential logic
//     if (data.email === 'user@example.com' && data.password === 'user123') {
//       localStorage.setItem('userLoggedIn', 'true');
//       navigate('/user'); // Navigate to user dashboard
//     } else {
//       alert('Invalid user credentials');
//     }
//   };

//   const onResetSubmit = (data: ResetForm) => {
//     alert(`Password reset link sent to ${data.email}`);
//     setShowResetForm(false);
//   };

//   return (
//     <div className="h-screen w-full flex">
//       {/* Left Side */}
//       <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white items-center justify-center p-10">
//         <div>
//           <RotatingWords />
//           <p className="text-2xl text-gray-300 text-center">
//             Empowering users with seamless access
//           </p>
//         </div>
//       </div>

//       {/* Right Side - Login Form */}
//       <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
//         <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
//           <div className="flex flex-col items-center mb-6 mt-4">
//             {/* You can add your logo here */}
//             <h1 className="text-3xl font-bold text-blue-500 mb-2">
//               {showResetForm ? 'Reset Password' : 'User Login'}
//             </h1>
//             <p className="text-sm text-gray-300">Welcome back, User!</p>
//           </div>

//           {showResetForm ? (
//             <form
//               onSubmit={handleResetSubmit(onResetSubmit)}
//               className="space-y-4"
//             >
//               <div>
//                 <label className="block text-gray-300 font-medium mb-1">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   {...resetRegister('email')}
//                   className="w-full px-4 py-2 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//                 />
//                 {resetErrors.email && (
//                   <p className="text-red-400 text-sm mt-1">
//                     {resetErrors.email.message}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
//               >
//                 Send Reset Link
//               </button>

//               <p className="text-center text-sm text-gray-400 mt-4">
//                 Back to login?{' '}
//                 <button
//                   type="button"
//                   className="text-blue-400 hover:underline"
//                   onClick={() => setShowResetForm(false)}
//                 >
//                   Login
//                 </button>
//               </p>
//             </form>
//           ) : (
//             <form
//               onSubmit={handleLoginSubmit(onLoginSubmit)}
//               className="space-y-4"
//             >
//               <div>
//                 <label className="block text-gray-300 font-medium mb-1">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   {...loginRegister('email')}
//                   className="w-full px-4 py-2 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//                 />
//                 {loginErrors.email && (
//                   <p className="text-red-400 text-sm mt-1">
//                     {loginErrors.email.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-gray-300 font-medium mb-1">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   {...loginRegister('password')}
//                   className="w-full px-4 py-2 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//                 />
//                 {loginErrors.password && (
//                   <p className="text-red-400 text-sm mt-1">
//                     {loginErrors.password.message}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
//               >
//                 Log In
//               </button>

//               <p className="text-center text-sm text-gray-400 mt-4">
//                 Forgot your password?{' '}
//                 <button
//                   type="button"
//                   className="text-blue-400 hover:underline"
//                   onClick={() => setShowResetForm(true)}
//                 >
//                   Reset
//                 </button>
//               </p>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserLogin;
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
});

const resetSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
});

type LoginForm = z.infer<typeof loginSchema>;
type ResetForm = z.infer<typeof resetSchema>;

// RotatingWords component (optional - you can customize this text for user login)
const RotatingWords = () => {
  const changingWords = [
    'Next label',
    'Next Generation',
    'Next Expectation',
    'Next Vision',
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % changingWords.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-5xl md:text-4xl font-bold mb-4 text-white">
      Welcome to <span className="text-blue-500">{changingWords[index]}</span>{' '}
      Portal
    </h1>
  );
};

const UserLogin = () => {
  const navigate = useNavigate();
  const [showResetForm, setShowResetForm] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem('userLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const {
    register: loginRegister,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
    reset: resetLoginForm,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: resetRegister,
    handleSubmit: handleResetSubmit,
    formState: { errors: resetErrors },
    reset: resetResetForm,
  } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const onLoginSubmit = (data: LoginForm) => {
    // Replace with your user credential logic
    if (data.email === 'user@example.com' && data.password === 'user123') {
      localStorage.setItem('userLoggedIn', 'true');
      setIsLoggedIn(true);
      navigate('/user'); // Navigate to user dashboard
    } else {
      alert('Invalid user credentials');
    }
  };

  const onResetSubmit = (data: ResetForm) => {
    alert(`Password reset link sent to ${data.email}`);
    setShowResetForm(false);
    resetResetForm();
  };

  // Logout function - redirects to login page
  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    setIsLoggedIn(false);
    setShowResetForm(false);
    resetLoginForm();
    resetResetForm();

    alert('Logged out successfully!');

    // Redirect to user login page after logout
    navigate('/user-login');
  };

  // If user is logged in, show a logged-in state instead of login form
  if (isLoggedIn) {
    return (
      <div className="h-screen w-full flex">
        {/* Left Side */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white items-center justify-center p-10">
          <div>
            <RotatingWords />
            <p className="text-2xl text-gray-300 text-center">
              You are successfully logged in!
            </p>
          </div>
        </div>

        {/* Right Side - Logged In State */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
            <div className="flex flex-col items-center mb-6 mt-4">
              <h1 className="text-3xl font-bold text-green-500 mb-2">
                Welcome Back!
              </h1>
              <p className="text-sm text-gray-300">
                You are logged in as user@example.com
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => navigate('/user')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
              >
                Go to Dashboard
              </button>

              <button
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex">
      {/* Left Side */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white items-center justify-center p-10">
        <div>
          <RotatingWords />
          <p className="text-2xl text-gray-300 text-center">
            Empowering users with seamless access
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
          <div className="flex flex-col items-center mb-6 mt-4">
            {/* You can add your logo here */}
            <h1 className="text-3xl font-bold text-blue-500 mb-2">
              {showResetForm ? 'Reset Password' : 'User Login'}
            </h1>
            <p className="text-sm text-gray-300">Welcome back, User!</p>
          </div>

          {showResetForm ? (
            <form
              onSubmit={handleResetSubmit(onResetSubmit)}
              className="space-y-4"
            >
              <div>
                <label className="block text-gray-300 font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...resetRegister('email')}
                  className="w-full px-4 py-2 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
                />
                {resetErrors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {resetErrors.email.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
              >
                Send Reset Link
              </button>

              <p className="text-center text-sm text-gray-400 mt-4">
                Back to login?{' '}
                <button
                  type="button"
                  className="text-blue-400 hover:underline"
                  onClick={() => setShowResetForm(false)}
                >
                  Login
                </button>
              </p>
            </form>
          ) : (
            <form
              onSubmit={handleLoginSubmit(onLoginSubmit)}
              className="space-y-4"
            >
              <div>
                <label className="block text-gray-300 font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...loginRegister('email')}
                  className="w-full px-4 py-2 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
                />
                {loginErrors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {loginErrors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  {...loginRegister('password')}
                  className="w-full px-4 py-2 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
                />
                {loginErrors.password && (
                  <p className="text-red-400 text-sm mt-1">
                    {loginErrors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
              >
                Log In
              </button>

              <p className="text-center text-sm text-gray-400 mt-4">
                Forgot your password?{' '}
                <button
                  type="button"
                  className="text-blue-400 hover:underline"
                  onClick={() => setShowResetForm(true)}
                >
                  Reset
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
