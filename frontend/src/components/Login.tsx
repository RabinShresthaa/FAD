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

// Rotating last word component
const RotatingWords = () => {
  const changingWords = [
    'Next label',
    'Next Generation',
    'Next Expection',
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
      Taking advertisement to{' '}
      <span className="text-blue-500">{changingWords[index]}</span>
    </h1>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const [showResetForm, setShowResetForm] = useState(false);

  const {
    register: loginRegister,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: resetRegister,
    handleSubmit: handleResetSubmit,
    formState: { errors: resetErrors },
  } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const onLoginSubmit = (data: LoginForm) => {
    if (data.email === 'sahil@gmail.com' && data.password === 'sahil123') {
      localStorage.setItem('loggedIn', 'true');
      navigate('/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  const onResetSubmit = (data: ResetForm) => {
    alert(`Reset link sent to ${data.email}`);
    setShowResetForm(false);
  };

  return (
    <div className="h-screen w-full flex">
      {/* Left Side */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white items-center justify-center p-10">
        <div>
          <RotatingWords />
          <p className="text-2xl text-gray-300">
            <center>We Promote Your Business with Excellence</center>
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
          <div className="flex flex-col items-center mb-6 mt-4">
            <img src="/FAD Logo.png" alt="FAD Logo" className="h-20 mb-5" />
            <h1 className="text-3xl font-bold text-blue-500 mb-2">
              {showResetForm ? 'Reset Password' : 'FAD Login'}
            </h1>
            <p className="text-sm text-gray-300">Followers of Advertisement</p>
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
                LOGIN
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

export default Login;
// import React, { useState, useEffect } from 'react';
// import {
//   Mail,
//   Eye,
//   EyeOff,
//   CheckCircle,
//   AlertCircle,
//   ArrowLeft,
// } from 'lucide-react';

// // Rotating last word component
// const RotatingWords = () => {
//   const changingWords = [
//     'Next label',
//     'Next Generation',
//     'Next Expection',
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
//       Taking advertisement to{' '}
//       <span className="text-blue-500">{changingWords[index]}</span>
//     </h1>
//   );
// };

// const LoginSignupSystem = () => {
//   const [currentView, setCurrentView] = useState('login'); // login, signup, verify, success, reset, resetVerify
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [verificationCode, setVerificationCode] = useState([
//     '',
//     '',
//     '',
//     '',
//     '',
//     '',
//   ]);
//   const [timer, setTimer] = useState(300); // 5 minutes
//   const [canResend, setCanResend] = useState(false);
//   const [userEmail, setUserEmail] = useState('');

//   // Form states
//   const [loginForm, setLoginForm] = useState({ email: '', password: '' });
//   const [signupForm, setSignupForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//   });
//   const [resetForm, setResetForm] = useState({ email: '' });
//   const [newPasswordForm, setNewPasswordForm] = useState({
//     password: '',
//     confirmPassword: '',
//   });
//   const [errors, setErrors] = useState({});

//   // Timer countdown for verification
//   useEffect(() => {
//     let interval;
//     if (currentView === 'verify' && timer > 0) {
//       interval = setInterval(() => {
//         setTimer(timer - 1);
//       }, 1000);
//     } else if (timer === 0) {
//       setCanResend(true);
//     }
//     return () => clearInterval(interval);
//   }, [currentView, timer]);

//   // Format timer display
//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   // Validation functions
//   const validateEmail = (email) => {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(email);
//   };

//   const validatePassword = (password) => {
//     return password.length >= 6;
//   };

//   // Simulate email sending (this would call your backend API in real implementation)
//   const simulateEmailSend = (email) => {
//     console.log(`📧 Verification email would be sent to: ${email}`);
//     // Generate a random 6-digit code (in real app, this would be sent via email)
//     const code = Math.floor(100000 + Math.random() * 900000).toString();
//     console.log(
//       `🔐 Generated verification code: ${code} (Check browser console for demo)`
//     );
//     // In real implementation, this code would be stored on your server
//     sessionStorage.setItem('verificationCode', code);

//     // Show the code in console for demo purposes
//     alert(
//       `Demo: Check browser console for verification code. In production, this would be sent to ${email}`
//     );
//     return true;
//   };

//   // Handle login
//   const handleLogin = async () => {
//     setIsLoading(true);
//     setErrors({});

//     // Validation
//     const newErrors = {};
//     if (!validateEmail(loginForm.email)) {
//       newErrors.email = 'Please enter a valid email';
//     }
//     if (!validatePassword(loginForm.password)) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       setIsLoading(false);
//       return;
//     }

//     // Simulate API call
//     setTimeout(() => {
//       if (
//         loginForm.email === 'sahil@gmail.com' &&
//         loginForm.password === 'sahil123'
//       ) {
//         alert(
//           '✅ Login successful! (In real app, you would be redirected to dashboard)'
//         );
//       } else {
//         // Check if user exists in "database" (in-memory storage for demo)
//         const users = JSON.parse(
//           sessionStorage.getItem('registeredUsers') || '[]'
//         );
//         const user = users.find(
//           (u) =>
//             u.email === loginForm.email && u.password === loginForm.password
//         );

//         if (user) {
//           if (user.verified) {
//             alert(
//               '✅ Login successful! (In real app, you would be redirected to dashboard)'
//             );
//           } else {
//             setUserEmail(loginForm.email);
//             simulateEmailSend(loginForm.email);
//             setCurrentView('verify');
//             setTimer(300);
//             setCanResend(false);
//           }
//         } else {
//           setErrors({ general: 'Invalid email or password' });
//         }
//       }
//       setIsLoading(false);
//     }, 1500);
//   };

//   // Handle signup
//   const handleSignup = async () => {
//     setIsLoading(true);
//     setErrors({});

//     // Validation
//     const newErrors = {};
//     if (!signupForm.name.trim()) {
//       newErrors.name = 'Name is required';
//     }
//     if (!validateEmail(signupForm.email)) {
//       newErrors.email = 'Please enter a valid email';
//     }
//     if (!validatePassword(signupForm.password)) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
//     if (signupForm.password !== signupForm.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       setIsLoading(false);
//       return;
//     }

//     // Check if user already exists
//     const users = JSON.parse(sessionStorage.getItem('registeredUsers') || '[]');
//     if (users.find((u) => u.email === signupForm.email)) {
//       setErrors({ email: 'User already exists with this email' });
//       setIsLoading(false);
//       return;
//     }

//     // Simulate API call
//     setTimeout(() => {
//       // Store user temporarily (unverified)
//       const newUser = {
//         name: signupForm.name,
//         email: signupForm.email,
//         password: signupForm.password,
//         verified: false,
//       };
//       users.push(newUser);
//       sessionStorage.setItem('registeredUsers', JSON.stringify(users));

//       setUserEmail(signupForm.email);
//       simulateEmailSend(signupForm.email);
//       setCurrentView('verify');
//       setTimer(300);
//       setCanResend(false);
//       setIsLoading(false);
//     }, 1500);
//   };

//   // Handle verification code input
//   const handleVerificationInput = (index, value) => {
//     if (value.length > 1) return;

//     const newCode = [...verificationCode];
//     newCode[index] = value;
//     setVerificationCode(newCode);

//     // Auto-focus next input
//     if (value && index < 5) {
//       const nextInput = document.getElementById(`code-${index + 1}`);
//       if (nextInput) nextInput.focus();
//     }
//   };

//   // Handle verification
//   const handleVerification = () => {
//     const enteredCode = verificationCode.join('');
//     const storedCode = sessionStorage.getItem('verificationCode');

//     if (enteredCode === storedCode) {
//       // Mark user as verified
//       const users = JSON.parse(
//         sessionStorage.getItem('registeredUsers') || '[]'
//       );
//       const userIndex = users.findIndex((u) => u.email === userEmail);
//       if (userIndex !== -1) {
//         users[userIndex].verified = true;
//         sessionStorage.setItem('registeredUsers', JSON.stringify(users));
//       }

//       setCurrentView('success');
//       sessionStorage.removeItem('verificationCode');
//     } else {
//       setErrors({ verification: 'Invalid verification code' });
//     }
//   };

//   // Handle resend verification code
//   const handleResend = () => {
//     simulateEmailSend(userEmail);
//     setTimer(300);
//     setCanResend(false);
//     setVerificationCode(['', '', '', '', '', '']);
//     setErrors({});
//   };

//   // Handle password reset request
//   const handlePasswordReset = async () => {
//     setIsLoading(true);
//     setErrors({});

//     // Validation
//     if (!validateEmail(resetForm.email)) {
//       setErrors({ email: 'Please enter a valid email' });
//       setIsLoading(false);
//       return;
//     }

//     // Check if user exists
//     const users = JSON.parse(sessionStorage.getItem('registeredUsers') || '[]');
//     const user = users.find((u) => u.email === resetForm.email);

//     if (!user && resetForm.email !== 'sahil@gmail.com') {
//       setErrors({ email: 'No account found with this email address' });
//       setIsLoading(false);
//       return;
//     }

//     // Simulate API call
//     setTimeout(() => {
//       setUserEmail(resetForm.email);
//       simulateEmailSend(resetForm.email);
//       setCurrentView('resetVerify');
//       setTimer(300);
//       setCanResend(false);
//       setIsLoading(false);
//     }, 1500);
//   };

//   // Handle password reset verification
//   const handleResetVerification = () => {
//     const enteredCode = verificationCode.join('');
//     const storedCode = sessionStorage.getItem('verificationCode');

//     if (enteredCode === storedCode) {
//       setCurrentView('newPassword');
//       sessionStorage.removeItem('verificationCode');
//       setVerificationCode(['', '', '', '', '', '']);
//     } else {
//       setErrors({ verification: 'Invalid verification code' });
//     }
//   };

//   // Handle new password setup
//   const handleNewPassword = async () => {
//     setIsLoading(true);
//     setErrors({});

//     // Validation
//     const newErrors = {};
//     if (!validatePassword(newPasswordForm.password)) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
//     if (newPasswordForm.password !== newPasswordForm.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       setIsLoading(false);
//       return;
//     }

//     // Simulate API call
//     setTimeout(() => {
//       // Update password in "database"
//       if (userEmail === 'sahil@gmail.com') {
//         // For demo user, just show success
//         alert('Password updated successfully for demo user!');
//       } else {
//         const users = JSON.parse(
//           sessionStorage.getItem('registeredUsers') || '[]'
//         );
//         const userIndex = users.findIndex((u) => u.email === userEmail);
//         if (userIndex !== -1) {
//           users[userIndex].password = newPasswordForm.password;
//           sessionStorage.setItem('registeredUsers', JSON.stringify(users));
//         }
//       }

//       setCurrentView('passwordSuccess');
//       setIsLoading(false);
//     }, 1500);
//   };

//   // Render login form
//   const renderLogin = () => (
//     <div className="space-y-6">
//       {errors.general && (
//         <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 rounded-xl flex items-center gap-2">
//           <AlertCircle size={16} />
//           {errors.general}
//         </div>
//       )}

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">Email</label>
//         <input
//           type="email"
//           value={loginForm.email}
//           onChange={(e) =>
//             setLoginForm({ ...loginForm, email: e.target.value })
//           }
//           className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//           placeholder="Enter your email"
//         />
//         {errors.email && (
//           <p className="text-red-400 text-sm mt-1">{errors.email}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">Password</label>
//         <div className="relative">
//           <input
//             type={showPassword ? 'text' : 'password'}
//             value={loginForm.password}
//             onChange={(e) =>
//               setLoginForm({ ...loginForm, password: e.target.value })
//             }
//             className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black pr-12"
//             placeholder="Enter your password"
//           />
//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//           >
//             {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//           </button>
//         </div>
//         {errors.password && (
//           <p className="text-red-400 text-sm mt-1">{errors.password}</p>
//         )}
//       </div>

//       <button
//         onClick={handleLogin}
//         disabled={isLoading}
//         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
//       >
//         {isLoading ? (
//           <>
//             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//             Logging in...
//           </>
//         ) : (
//           'LOGIN'
//         )}
//       </button>

//       <p className="text-center text-sm text-gray-400">
//         Don't have an account?{' '}
//         <button
//           type="button"
//           className="text-blue-400 hover:underline font-medium"
//           onClick={() => setCurrentView('signup')}
//         >
//           Sign up
//         </button>
//         <br />
//         <button
//           type="button"
//           className="text-blue-400 hover:underline font-medium mt-2"
//           onClick={() => setCurrentView('reset')}
//         >
//           Forgot your password? Reset
//         </button>
//       </p>
//     </div>
//   );

//   // Render signup form
//   const renderSignup = () => (
//     <div className="space-y-6">
//       <div>
//         <label className="block text-gray-300 font-medium mb-2">
//           Full Name
//         </label>
//         <input
//           type="text"
//           value={signupForm.name}
//           onChange={(e) =>
//             setSignupForm({ ...signupForm, name: e.target.value })
//           }
//           className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//           placeholder="Enter your full name"
//         />
//         {errors.name && (
//           <p className="text-red-400 text-sm mt-1">{errors.name}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">Email</label>
//         <input
//           type="email"
//           value={signupForm.email}
//           onChange={(e) =>
//             setSignupForm({ ...signupForm, email: e.target.value })
//           }
//           className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//           placeholder="Enter your email"
//         />
//         {errors.email && (
//           <p className="text-red-400 text-sm mt-1">{errors.email}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">Password</label>
//         <div className="relative">
//           <input
//             type={showPassword ? 'text' : 'password'}
//             value={signupForm.password}
//             onChange={(e) =>
//               setSignupForm({ ...signupForm, password: e.target.value })
//             }
//             className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black pr-12"
//             placeholder="Create a password"
//           />
//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//           >
//             {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//           </button>
//         </div>
//         {errors.password && (
//           <p className="text-red-400 text-sm mt-1">{errors.password}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">
//           Confirm Password
//         </label>
//         <div className="relative">
//           <input
//             type={showConfirmPassword ? 'text' : 'password'}
//             value={signupForm.confirmPassword}
//             onChange={(e) =>
//               setSignupForm({ ...signupForm, confirmPassword: e.target.value })
//             }
//             className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black pr-12"
//             placeholder="Confirm your password"
//           />
//           <button
//             type="button"
//             onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//           >
//             {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//           </button>
//         </div>
//         {errors.confirmPassword && (
//           <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
//         )}
//       </div>

//       <button
//         onClick={handleSignup}
//         disabled={isLoading}
//         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
//       >
//         {isLoading ? (
//           <>
//             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//             Creating Account...
//           </>
//         ) : (
//           'CREATE ACCOUNT'
//         )}
//       </button>

//       <p className="text-center text-sm text-gray-400">
//         Already have an account?{' '}
//         <button
//           type="button"
//           className="text-blue-400 hover:underline font-medium"
//           onClick={() => setCurrentView('login')}
//         >
//           Log in
//         </button>
//       </p>
//     </div>
//   );

//   // Render verification form
//   const renderVerification = () => (
//     <div className="space-y-6 text-center">
//       <div className="bg-blue-500/20 border border-blue-500 text-blue-300 px-4 py-3 rounded-xl flex items-center gap-3">
//         <Mail size={20} />
//         <div className="text-left">
//           <p className="font-medium">Verification email sent!</p>
//           <p className="text-sm opacity-90">Check your inbox at {userEmail}</p>
//         </div>
//       </div>

//       {errors.verification && (
//         <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 rounded-xl flex items-center gap-2">
//           <AlertCircle size={16} />
//           {errors.verification}
//         </div>
//       )}

//       <div>
//         <h3 className="text-xl font-semibold text-white mb-2">
//           Enter Verification Code
//         </h3>
//         <p className="text-gray-400 text-sm mb-6">
//           Enter the 6-digit code we sent to your email
//         </p>

//         <div className="flex justify-center gap-3 mb-6">
//           {verificationCode.map((digit, index) => (
//             <input
//               key={index}
//               id={`code-${index}`}
//               type="text"
//               maxLength="1"
//               value={digit}
//               onChange={(e) => handleVerificationInput(index, e.target.value)}
//               className="w-12 h-12 text-center text-xl font-bold border border-gray-500 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//             />
//           ))}
//         </div>

//         <div className="text-sm text-gray-400 mb-4">
//           Time remaining:{' '}
//           <span className="font-mono text-blue-400">{formatTime(timer)}</span>
//         </div>
//       </div>

//       <button
//         onClick={handleVerification}
//         disabled={verificationCode.join('').length !== 6}
//         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-3 rounded-xl font-semibold transition"
//       >
//         VERIFY EMAIL
//       </button>

//       <div className="flex flex-col gap-2">
//         <button
//           onClick={handleResend}
//           disabled={!canResend}
//           className="text-blue-400 hover:underline disabled:text-gray-500 disabled:no-underline text-sm"
//         >
//           {canResend
//             ? 'Resend verification code'
//             : `Resend in ${formatTime(timer)}`}
//         </button>

//         <button
//           onClick={() => setCurrentView('login')}
//           className="text-gray-400 hover:underline text-sm flex items-center justify-center gap-1"
//         >
//           <ArrowLeft size={16} />
//           Back to login
//         </button>
//       </div>
//     </div>
//   );

//   // Render success message
//   const renderSuccess = () => (
//     <div className="space-y-6 text-center">
//       <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-6 rounded-xl">
//         <CheckCircle size={48} className="mx-auto mb-4" />
//         <h3 className="text-xl font-semibold mb-2">
//           Email Verified Successfully!
//         </h3>
//         <p className="text-sm opacity-90">
//           Your account has been verified and is ready to use.
//         </p>
//       </div>

//       <button
//         onClick={() => setCurrentView('login')}
//         className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
//       >
//         CONTINUE TO LOGIN
//       </button>
//     </div>
//   );

//   // Render password reset form
//   const renderPasswordReset = () => (
//     <div className="space-y-6">
//       <div className="bg-blue-500/20 border border-blue-500 text-blue-300 px-4 py-3 rounded-xl">
//         <p className="text-sm">
//           Enter your email address and we'll send you a verification code to
//           reset your password.
//         </p>
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">
//           Email Address
//         </label>
//         <input
//           type="email"
//           value={resetForm.email}
//           onChange={(e) =>
//             setResetForm({ ...resetForm, email: e.target.value })
//           }
//           className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//           placeholder="Enter your email address"
//         />
//         {errors.email && (
//           <p className="text-red-400 text-sm mt-1">{errors.email}</p>
//         )}
//       </div>

//       <button
//         onClick={handlePasswordReset}
//         disabled={isLoading}
//         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
//       >
//         {isLoading ? (
//           <>
//             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//             Sending Reset Code...
//           </>
//         ) : (
//           'SEND RESET CODE'
//         )}
//       </button>

//       <p className="text-center text-sm text-gray-400">
//         Remember your password?{' '}
//         <button
//           type="button"
//           className="text-blue-400 hover:underline font-medium"
//           onClick={() => setCurrentView('login')}
//         >
//           Back to login
//         </button>
//       </p>
//     </div>
//   );

//   // Render reset verification form
//   const renderResetVerification = () => (
//     <div className="space-y-6 text-center">
//       <div className="bg-blue-500/20 border border-blue-500 text-blue-300 px-4 py-3 rounded-xl flex items-center gap-3">
//         <Mail size={20} />
//         <div className="text-left">
//           <p className="font-medium">Reset code sent!</p>
//           <p className="text-sm opacity-90">Check your inbox at {userEmail}</p>
//         </div>
//       </div>

//       {errors.verification && (
//         <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 rounded-xl flex items-center gap-2">
//           <AlertCircle size={16} />
//           {errors.verification}
//         </div>
//       )}

//       <div>
//         <h3 className="text-xl font-semibold text-white mb-2">
//           Enter Reset Code
//         </h3>
//         <p className="text-gray-400 text-sm mb-6">
//           Enter the 6-digit code we sent to reset your password
//         </p>

//         <div className="flex justify-center gap-3 mb-6">
//           {verificationCode.map((digit, index) => (
//             <input
//               key={index}
//               id={`code-${index}`}
//               type="text"
//               maxLength="1"
//               value={digit}
//               onChange={(e) => handleVerificationInput(index, e.target.value)}
//               className="w-12 h-12 text-center text-xl font-bold border border-gray-500 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black"
//             />
//           ))}
//         </div>

//         <div className="text-sm text-gray-400 mb-4">
//           Time remaining:{' '}
//           <span className="font-mono text-blue-400">{formatTime(timer)}</span>
//         </div>
//       </div>

//       <button
//         onClick={handleResetVerification}
//         disabled={verificationCode.join('').length !== 6}
//         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-3 rounded-xl font-semibold transition"
//       >
//         VERIFY CODE
//       </button>

//       <div className="flex flex-col gap-2">
//         <button
//           onClick={handleResend}
//           disabled={!canResend}
//           className="text-blue-400 hover:underline disabled:text-gray-500 disabled:no-underline text-sm"
//         >
//           {canResend ? 'Resend reset code' : `Resend in ${formatTime(timer)}`}
//         </button>

//         <button
//           onClick={() => setCurrentView('login')}
//           className="text-gray-400 hover:underline text-sm flex items-center justify-center gap-1"
//         >
//           <ArrowLeft size={16} />
//           Back to login
//         </button>
//       </div>
//     </div>
//   );

//   // Render new password form
//   const renderNewPassword = () => (
//     <div className="space-y-6">
//       <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-3 rounded-xl">
//         <p className="text-sm">Code verified! Now create your new password.</p>
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">
//           New Password
//         </label>
//         <div className="relative">
//           <input
//             type={showPassword ? 'text' : 'password'}
//             value={newPasswordForm.password}
//             onChange={(e) =>
//               setNewPasswordForm({
//                 ...newPasswordForm,
//                 password: e.target.value,
//               })
//             }
//             className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black pr-12"
//             placeholder="Enter new password"
//           />
//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//           >
//             {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//           </button>
//         </div>
//         {errors.password && (
//           <p className="text-red-400 text-sm mt-1">{errors.password}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-gray-300 font-medium mb-2">
//           Confirm New Password
//         </label>
//         <div className="relative">
//           <input
//             type={showConfirmPassword ? 'text' : 'password'}
//             value={newPasswordForm.confirmPassword}
//             onChange={(e) =>
//               setNewPasswordForm({
//                 ...newPasswordForm,
//                 confirmPassword: e.target.value,
//               })
//             }
//             className="w-full px-4 py-3 rounded-xl border border-gray-500 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-black pr-12"
//             placeholder="Confirm new password"
//           />
//           <button
//             type="button"
//             onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//           >
//             {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//           </button>
//         </div>
//         {errors.confirmPassword && (
//           <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
//         )}
//       </div>

//       <button
//         onClick={handleNewPassword}
//         disabled={isLoading}
//         className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
//       >
//         {isLoading ? (
//           <>
//             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//             Updating Password...
//           </>
//         ) : (
//           'UPDATE PASSWORD'
//         )}
//       </button>
//     </div>
//   );

//   // Render password reset success
//   const renderPasswordSuccess = () => (
//     <div className="space-y-6 text-center">
//       <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-6 rounded-xl">
//         <CheckCircle size={48} className="mx-auto mb-4" />
//         <h3 className="text-xl font-semibold mb-2">
//           Password Updated Successfully!
//         </h3>
//         <p className="text-sm opacity-90">
//           Your password has been changed. You can now log in with your new
//           password.
//         </p>
//       </div>

//       <button
//         onClick={() => {
//           setCurrentView('login');
//           setResetForm({ email: '' });
//           setNewPasswordForm({ password: '', confirmPassword: '' });
//           setErrors({});
//         }}
//         className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
//       >
//         CONTINUE TO LOGIN
//       </button>
//     </div>
//   );

//   return (
//     <div className="h-screen w-full flex">
//       {/* Left Side */}
//       <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white items-center justify-center p-10">
//         <div>
//           <RotatingWords />
//           <p className="text-2xl text-gray-300 text-center">
//             We Promote Your Business with Excellence
//           </p>
//         </div>
//       </div>

//       {/* Right Side - Forms */}
//       <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
//         <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
//           <div className="flex flex-col items-center mb-6">
//             <div className="h-20 w-20 bg-blue-600 rounded-full flex items-center justify-center mb-4">
//               <span className="text-2xl font-bold text-white">FAD</span>
//             </div>
//             <h1 className="text-3xl font-bold text-blue-500 mb-2">
//               {currentView === 'login' && 'FAD Login'}
//               {currentView === 'signup' && 'Create Account'}
//               {currentView === 'verify' && 'Verify Email'}
//               {currentView === 'success' && 'Welcome!'}
//               {currentView === 'reset' && 'Reset Password'}
//               {currentView === 'resetVerify' && 'Enter Reset Code'}
//               {currentView === 'newPassword' && 'New Password'}
//               {currentView === 'passwordSuccess' && 'Success!'}
//             </h1>
//             <p className="text-sm text-gray-300">Followers of Advertisement</p>
//           </div>

//           {currentView === 'login' && renderLogin()}
//           {currentView === 'signup' && renderSignup()}
//           {currentView === 'verify' && renderVerification()}
//           {currentView === 'success' && renderSuccess()}
//           {currentView === 'reset' && renderPasswordReset()}
//           {currentView === 'resetVerify' && renderResetVerification()}
//           {currentView === 'newPassword' && renderNewPassword()}
//           {currentView === 'passwordSuccess' && renderPasswordSuccess()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginSignupSystem;
