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

// const signupSchema = z
//   .object({
//     name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
//     email: z.string().email({ message: 'Please enter a valid email' }),
//     password: z
//       .string()
//       .min(6, { message: 'Password must be at least 6 characters' }),
//     confirmPassword: z
//       .string()
//       .min(6, { message: 'Password must be at least 6 characters' }),
//   })
//   .refine((data) => data.password === data.confirmPassword, {
//     message: "Passwords don't match",
//     path: ['confirmPassword'],
//   });

// type LoginForm = z.infer<typeof loginSchema>;
// type ResetForm = z.infer<typeof resetSchema>;
// type SignupForm = z.infer<typeof signupSchema>;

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
//     <h1 className="mb-4 text-5xl font-bold text-white md:text-4xl">
//       Taking advertisement to{' '}
//       <span className="text-blue-500">{changingWords[index]}</span>
//     </h1>
//   );
// };

// const Login = () => {
//   const navigate = useNavigate();
//   const [showResetForm, setShowResetForm] = useState(false);
//   const [showSignupForm, setShowSignupForm] = useState(false);
//   const [showVerificationForm, setShowVerificationForm] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [currentEmail, setCurrentEmail] = useState('');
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

//   // Backend API base URL - adjust this to match your server
//   const API_BASE = 'http://localhost:3000/api';

//   const {
//     register: loginRegister,
//     handleSubmit: handleLoginSubmit,
//     formState: { errors: loginErrors },
//     setError: setLoginError,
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

//   const {
//     register: signupRegister,
//     handleSubmit: handleSignupSubmit,
//     formState: { errors: signupErrors },
//     setError: setSignupError,
//   } = useForm<SignupForm>({
//     resolver: zodResolver(signupSchema),
//   });

//   // Timer countdown for verification
//   useEffect(() => {
//     let interval: NodeJS.Timeout;
//     if (showVerificationForm && timer > 0) {
//       interval = setInterval(() => {
//         setTimer(timer - 1);
//       }, 1000);
//     } else if (timer === 0) {
//       setCanResend(true);
//     }
//     return () => clearInterval(interval);
//   }, [showVerificationForm, timer]);

//   // Format timer display
//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   // API call helper function
//   const apiCall = async (endpoint: string, data: any) => {
//     try {
//       const response = await fetch(`${API_BASE}${endpoint}`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(data),
//       });

//       const result = await response.json();
//       return { ...result, status: response.status };
//     } catch (error) {
//       console.error('API call failed:', error);
//       return {
//         success: false,
//         message: 'Network error. Please check if the server is running.',
//         status: 500,
//       };
//     }
//   };

//   // Handle login with real backend
//   const onLoginSubmit = async (data: LoginForm) => {
//     setIsLoading(true);

//     // Call backend API for login
//     const result = await apiCall('/auth/login', {
//       email: data.email,
//       password: data.password,
//     });

//     if (result.success) {
//       // Login successful
//       localStorage.setItem('loggedIn', 'true');
//       localStorage.setItem('user', JSON.stringify(result.user));
//       localStorage.setItem('token', result.token);
//       navigate('/dashboard');
//     } else if (result.needsVerification) {
//       // User needs email verification
//       setCurrentEmail(data.email);
//       await sendVerificationEmail(data.email);
//       setShowVerificationForm(true);
//       setTimer(300);
//       setCanResend(false);
//     } else {
//       // Login failed
//       setLoginError('root', {
//         type: 'manual',
//         message: result.message || 'Login failed',
//       });
//     }

//     setIsLoading(false);
//   };

//   // Handle signup with real backend
//   const onSignupSubmit = async (data: SignupForm) => {
//     setIsLoading(true);

//     // First register the user
//     const registerResult = await apiCall('/auth/register', {
//       name: data.name,
//       email: data.email,
//       password: data.password,
//     });

//     if (registerResult.success) {
//       // Registration successful, now send verification email
//       setCurrentEmail(data.email);
//       await sendVerificationEmail(data.email);
//       setShowSignupForm(false);
//       setShowVerificationForm(true);
//       setTimer(300);
//       setCanResend(false);
//     } else {
//       setSignupError('root', {
//         type: 'manual',
//         message: registerResult.message || 'Registration failed',
//       });
//     }

//     setIsLoading(false);
//   };

//   // Send verification email
//   const sendVerificationEmail = async (email: string) => {
//     const result = await apiCall('/auth/send-verification', { email });
//     return result.success;
//   };

//   // Handle verification code input
//   const handleVerificationInput = (index: number, value: string) => {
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

//   // Handle email verification
//   const handleVerification = async () => {
//     const enteredCode = verificationCode.join('');

//     if (enteredCode.length !== 6) {
//       alert('Please enter the complete 6-digit code');
//       return;
//     }

//     setIsLoading(true);

//     const result = await apiCall('/auth/verify-email', {
//       email: currentEmail,
//       code: enteredCode,
//     });

//     if (result.success) {
//       // Verification successful
//       localStorage.setItem('loggedIn', 'true');
//       localStorage.setItem('user', JSON.stringify(result.user));
//       localStorage.setItem('token', result.token);

//       alert('Email verified successfully! Welcome to FAD!');
//       navigate('/dashboard');
//     } else {
//       alert(result.message || 'Verification failed');
//       // Clear the verification code on failure
//       setVerificationCode(['', '', '', '', '', '']);
//     }

//     setIsLoading(false);
//   };

//   // Handle resend verification code
//   const handleResend = async () => {
//     setIsLoading(true);

//     const success = await sendVerificationEmail(currentEmail);

//     if (success) {
//       setTimer(300);
//       setCanResend(false);
//       setVerificationCode(['', '', '', '', '', '']);
//       alert('New verification code sent!');
//     } else {
//       alert('Failed to resend verification code');
//     }

//     setIsLoading(false);
//   };

//   // Handle password reset (you can implement this similarly)
//   const onResetSubmit = (data: ResetForm) => {
//     alert(`Reset link sent to ${data.email}`);
//     setShowResetForm(false);
//   };

//   const getCurrentTitle = () => {
//     if (showVerificationForm) return 'Verify Email';
//     if (showSignupForm) return 'Create Account';
//     if (showResetForm) return 'Reset Password';
//     return 'FAD Login';
//   };

//   return (
//     <div className="flex w-full h-screen">
//       {/* Left Side */}
//       <div className="items-center justify-center hidden w-1/2 p-10 text-white md:flex bg-gradient-to-br from-black via-gray-900 to-gray-800">
//         <div>
//           <RotatingWords />
//           <p className="text-2xl text-gray-300">
//             <center>We Promote Your Business with Excellence</center>
//           </p>
//         </div>
//       </div>

//       {/* Right Side - Login Form */}
//       <div className="flex items-center justify-center w-full px-4 md:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
//         <div className="w-full max-w-md p-8 border shadow-2xl bg-white/10 backdrop-blur-md rounded-3xl border-white/20">
//           <div className="flex flex-col items-center mt-4 mb-6">
//             <img src="/FAD Logo.png" alt="FAD Logo" className="h-20 mb-5" />
//             <h1 className="mb-2 text-3xl font-bold text-blue-500">
//               {getCurrentTitle()}
//             </h1>
//             <p className="text-sm text-gray-300">Followers of Advertisement</p>
//           </div>

//           {/* Email Verification Form */}
//           {showVerificationForm ? (
//             <div className="space-y-4">
//               <div className="px-4 py-3 text-blue-300 border border-blue-500 bg-blue-500/20 rounded-xl">
//                 <p className="text-sm">
//                   📧 Verification code sent to <strong>{currentEmail}</strong>
//                 </p>
//               </div>

//               <div className="text-center">
//                 <p className="mb-4 text-sm text-gray-300">
//                   Enter the 6-digit code from your email:
//                 </p>

//                 <div className="flex justify-center gap-2 mb-4">
//                   {verificationCode.map((digit, index) => (
//                     <input
//                       key={index}
//                       id={`code-${index}`}
//                       type="text"
//                       maxLength={1}
//                       value={digit}
//                       onChange={(e) =>
//                         handleVerificationInput(index, e.target.value)
//                       }
//                       className="w-10 h-12 text-xl font-bold text-center text-black bg-white border border-gray-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   ))}
//                 </div>

//                 <div className="mb-4 text-sm text-gray-400">
//                   Time remaining:{' '}
//                   <span className="font-mono text-blue-400">
//                     {formatTime(timer)}
//                   </span>
//                 </div>
//               </div>

//               <button
//                 onClick={handleVerification}
//                 disabled={isLoading || verificationCode.join('').length !== 6}
//                 className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-xl"
//               >
//                 {isLoading ? 'Verifying...' : 'VERIFY EMAIL'}
//               </button>

//               <div className="space-y-2 text-center">
//                 <button
//                   onClick={handleResend}
//                   disabled={!canResend || isLoading}
//                   className="text-sm text-blue-400 hover:underline disabled:text-gray-500 disabled:no-underline"
//                 >
//                   {canResend ? 'Resend code' : `Resend in ${formatTime(timer)}`}
//                 </button>

//                 <p>
//                   <button
//                     type="button"
//                     className="text-sm text-gray-400 hover:underline"
//                     onClick={() => {
//                       setShowVerificationForm(false);
//                       setShowSignupForm(false);
//                       setShowResetForm(false);
//                     }}
//                   >
//                     ← Back to login
//                   </button>
//                 </p>
//               </div>
//             </div>
//           ) : /* Sign Up Form */
//           showSignupForm ? (
//             <form
//               onSubmit={handleSignupSubmit(onSignupSubmit)}
//               className="space-y-4"
//             >
//               {signupErrors.root && (
//                 <div className="px-4 py-2 text-sm text-red-300 border border-red-500 bg-red-500/20 rounded-xl">
//                   {signupErrors.root.message}
//                 </div>
//               )}

//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   {...signupRegister('name')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                   placeholder="Enter your full name"
//                 />
//                 {signupErrors.name && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {signupErrors.name.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   {...signupRegister('email')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                   placeholder="Enter your email"
//                 />
//                 {signupErrors.email && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {signupErrors.email.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   {...signupRegister('password')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                   placeholder="Create a password"
//                 />
//                 {signupErrors.password && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {signupErrors.password.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Confirm Password
//                 </label>
//                 <input
//                   type="password"
//                   {...signupRegister('confirmPassword')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                   placeholder="Confirm your password"
//                 />
//                 {signupErrors.confirmPassword && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {signupErrors.confirmPassword.message}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl"
//               >
//                 {isLoading ? 'Creating Account...' : 'CREATE ACCOUNT'}
//               </button>

//               <p className="mt-4 text-sm text-center text-gray-400">
//                 Already have an account?{' '}
//                 <button
//                   type="button"
//                   className="text-blue-400 hover:underline"
//                   onClick={() => setShowSignupForm(false)}
//                 >
//                   Login
//                 </button>
//               </p>
//             </form>
//           ) : /* Reset Password Form */
//           showResetForm ? (
//             <form
//               onSubmit={handleResetSubmit(onResetSubmit)}
//               className="space-y-4"
//             >
//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   {...resetRegister('email')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                 />
//                 {resetErrors.email && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {resetErrors.email.message}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="submit"
//                 className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 rounded-xl"
//               >
//                 Send Reset Link
//               </button>

//               <p className="mt-4 text-sm text-center text-gray-400">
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
//             /* Login Form */
//             <form
//               onSubmit={handleLoginSubmit(onLoginSubmit)}
//               className="space-y-4"
//             >
//               {loginErrors.root && (
//                 <div className="px-4 py-2 text-sm text-red-300 border border-red-500 bg-red-500/20 rounded-xl">
//                   {loginErrors.root.message}
//                 </div>
//               )}

//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   {...loginRegister('email')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                 />
//                 {loginErrors.email && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {loginErrors.email.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block mb-1 font-medium text-gray-300">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   {...loginRegister('password')}
//                   className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
//                 />
//                 {loginErrors.password && (
//                   <p className="mt-1 text-sm text-red-400">
//                     {loginErrors.password.message}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl"
//               >
//                 {isLoading ? 'Logging in...' : 'LOGIN'}
//               </button>

//               <div className="mt-4 space-y-2 text-sm text-center text-gray-400">
//                 <p>
//                   Don't have an account?{' '}
//                   <button
//                     type="button"
//                     className="text-blue-400 hover:underline"
//                     onClick={() => setShowSignupForm(true)}
//                   >
//                     Sign up
//                   </button>
//                 </p>
//                 <p>
//                   Forgot your password?{' '}
//                   <button
//                     type="button"
//                     className="text-blue-400 hover:underline"
//                     onClick={() => setShowResetForm(true)}
//                   >
//                     Reset
//                   </button>
//                 </p>
//               </div>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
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
  code: z.string().min(6, { message: 'Please enter the 6-digit code' }),
  newPassword: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
});

const signupSchema = z
  .object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.string().email({ message: 'Please enter a valid email' }),
    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type LoginForm = z.infer<typeof loginSchema>;
type ResetForm = z.infer<typeof resetSchema>;
type SignupForm = z.infer<typeof signupSchema>;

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
    <h1 className="mb-4 text-5xl font-bold text-white md:text-4xl">
      Taking advertisement to{' '}
      <span className="text-blue-500">{changingWords[index]}</span>
    </h1>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const [showResetForm, setShowResetForm] = useState(false);
  const [showResetStep, setShowResetStep] = useState(1); // 1: email, 2: code & new password
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [showVerificationForm, setShowVerificationForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentEmail, setCurrentEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState([
    '',
    '',
    '',
    '',
    '',
    '',
  ]);
  const [resetCode, setResetCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

  // Backend API base URL - adjust this to match your server
  const API_BASE = 'http://localhost:3000/api';

  const {
    register: loginRegister,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
    setError: setLoginError,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: resetRegister,
    handleSubmit: handleResetSubmit,
    formState: { errors: resetErrors },
    setError: setResetError,
  } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const {
    register: signupRegister,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors },
    setError: setSignupError,
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  // Timer countdown for verification
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showVerificationForm && timer > 0) {
      interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [showVerificationForm, timer]);

  // Format timer display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // API call helper function
  const apiCall = async (endpoint: string, data: any) => {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      return { ...result, status: response.status };
    } catch (error) {
      console.error('API call failed:', error);
      return {
        success: false,
        message: 'Network error. Please check if the server is running.',
        status: 500,
      };
    }
  };

  // Handle login with real backend
  const onLoginSubmit = async (data: LoginForm) => {
    setIsLoading(true);

    // Call backend API for login
    const result = await apiCall('/auth/login', {
      email: data.email,
      password: data.password,
    });

    if (result.success) {
      // Login successful
      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('user', JSON.stringify(result.user));
      localStorage.setItem('token', result.token);
      navigate('/dashboard');
    } else if (result.needsVerification) {
      // User needs email verification
      setCurrentEmail(data.email);
      await sendVerificationEmail(data.email);
      setShowVerificationForm(true);
      setTimer(300);
      setCanResend(false);
    } else {
      // Login failed
      setLoginError('root', {
        type: 'manual',
        message: result.message || 'Login failed',
      });
    }

    setIsLoading(false);
  };

  // Handle signup with real backend
  const onSignupSubmit = async (data: SignupForm) => {
    setIsLoading(true);

    // First register the user
    const registerResult = await apiCall('/auth/register', {
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (registerResult.success) {
      // Registration successful, now send verification email
      setCurrentEmail(data.email);
      await sendVerificationEmail(data.email);
      setShowSignupForm(false);
      setShowVerificationForm(true);
      setTimer(300);
      setCanResend(false);
    } else {
      setSignupError('root', {
        type: 'manual',
        message: registerResult.message || 'Registration failed',
      });
    }

    setIsLoading(false);
  };

  // Send verification email
  const sendVerificationEmail = async (email: string) => {
    const result = await apiCall('/auth/send-verification', { email });
    return result.success;
  };

  // Handle verification code input
  const handleVerificationInput = (index: number, value: string) => {
    if (value.length > 1) return;

    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  // Handle reset code input
  const handleResetCodeInput = (index: number, value: string) => {
    if (value.length > 1) return;

    const newCode = [...resetCode];
    newCode[index] = value;
    setResetCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`reset-code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  // Handle email verification
  const handleVerification = async () => {
    const enteredCode = verificationCode.join('');

    if (enteredCode.length !== 6) {
      alert('Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);

    const result = await apiCall('/auth/verify-email', {
      email: currentEmail,
      code: enteredCode,
    });

    if (result.success) {
      // Verification successful
      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('user', JSON.stringify(result.user));
      localStorage.setItem('token', result.token);

      alert('Email verified successfully! Welcome to FAD!');
      navigate('/dashboard');
    } else {
      alert(result.message || 'Verification failed');
      // Clear the verification code on failure
      setVerificationCode(['', '', '', '', '', '']);
    }

    setIsLoading(false);
  };

  // Handle resend verification code
  const handleResend = async () => {
    setIsLoading(true);

    const success = await sendVerificationEmail(currentEmail);

    if (success) {
      setTimer(300);
      setCanResend(false);
      setVerificationCode(['', '', '', '', '', '']);
      alert('New verification code sent!');
    } else {
      alert('Failed to resend verification code');
    }

    setIsLoading(false);
  };

  // Handle password reset request (step 1)
  const handleResetRequest = async (data: { email: string }) => {
    setIsLoading(true);

    const result = await apiCall('/auth/request-reset', {
      email: data.email,
    });

    if (result.success) {
      setCurrentEmail(data.email);
      setShowResetStep(2);
      alert(`Reset code sent to ${data.email}`);
    } else {
      alert(result.message || 'Failed to send reset code');
    }

    setIsLoading(false);
  };

  // Handle password reset with code (step 2)
  const onResetSubmit = async (data: ResetForm) => {
    const enteredCode = resetCode.join('');

    if (enteredCode.length !== 6) {
      alert('Please enter the complete 6-digit reset code');
      return;
    }

    setIsLoading(true);

    const result = await apiCall('/auth/reset-password', {
      email: currentEmail,
      code: enteredCode,
      newPassword: data.newPassword,
    });

    if (result.success) {
      alert(
        'Password reset successfully! You can now login with your new password.'
      );
      setShowResetForm(false);
      setShowResetStep(1);
      setResetCode(['', '', '', '', '', '']);
    } else {
      setResetError('root', {
        type: 'manual',
        message: result.message || 'Password reset failed',
      });
    }

    setIsLoading(false);
  };

  const getCurrentTitle = () => {
    if (showVerificationForm) return 'Verify Email';
    if (showSignupForm) return 'Create Account';
    if (showResetForm) {
      return showResetStep === 1 ? 'Reset Password' : 'Enter Reset Code';
    }
    return 'FAD Admin Login';
  };

  return (
    <div className="flex w-full h-screen">
      {/* Left Side */}
      <div className="items-center justify-center hidden w-1/2 p-10 text-white md:flex bg-gradient-to-br from-black via-gray-900 to-gray-800">
        <div>
          <RotatingWords />
          <p className="text-2xl text-gray-300">
            <center>We Promote Your Business with Excellence</center>
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex items-center justify-center w-full px-4 md:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="w-full max-w-md p-8 border shadow-2xl bg-white/10 backdrop-blur-md rounded-3xl border-white/20">
          <div className="flex flex-col items-center mt-4 mb-6">
            <img src="/FAD Logo.png" alt="FAD Logo" className="h-20 mb-5" />
            <h1 className="mb-2 text-3xl font-bold text-blue-500">
              {getCurrentTitle()}
            </h1>
            <p className="text-sm text-gray-300">Followers of Advertisement</p>
          </div>

          {/* Email Verification Form */}
          {showVerificationForm ? (
            <div className="space-y-4">
              <div className="px-4 py-3 text-blue-300 border border-blue-500 bg-blue-500/20 rounded-xl">
                <p className="text-sm">
                  📧 Verification code sent to <strong>{currentEmail}</strong>
                </p>
              </div>

              <div className="text-center">
                <p className="mb-4 text-sm text-gray-300">
                  Enter the 6-digit code from your email:
                </p>

                <div className="flex justify-center gap-2 mb-4">
                  {verificationCode.map((digit, index) => (
                    <input
                      key={index}
                      id={`code-${index}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) =>
                        handleVerificationInput(index, e.target.value)
                      }
                      className="w-10 h-12 text-xl font-bold text-center text-black bg-white border border-gray-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ))}
                </div>

                <div className="mb-4 text-sm text-gray-400">
                  Time remaining:{' '}
                  <span className="font-mono text-blue-400">
                    {formatTime(timer)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleVerification}
                disabled={isLoading || verificationCode.join('').length !== 6}
                className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-xl"
              >
                {isLoading ? 'Verifying...' : 'VERIFY EMAIL'}
              </button>

              <div className="space-y-2 text-center">
                <button
                  onClick={handleResend}
                  disabled={!canResend || isLoading}
                  className="text-sm text-blue-400 hover:underline disabled:text-gray-500 disabled:no-underline"
                >
                  {canResend ? 'Resend code' : `Resend in ${formatTime(timer)}`}
                </button>

                <p>
                  <button
                    type="button"
                    className="text-sm text-gray-400 hover:underline"
                    onClick={() => {
                      setShowVerificationForm(false);
                      setShowSignupForm(false);
                      setShowResetForm(false);
                    }}
                  >
                    ← Back to login
                  </button>
                </p>
              </div>
            </div>
          ) : /* Sign Up Form */
          showSignupForm ? (
            <form
              onSubmit={handleSignupSubmit(onSignupSubmit)}
              className="space-y-4"
            >
              {signupErrors.root && (
                <div className="px-4 py-2 text-sm text-red-300 border border-red-500 bg-red-500/20 rounded-xl">
                  {signupErrors.root.message}
                </div>
              )}

              <div>
                <label className="block mb-1 font-medium text-gray-300">
                  Full Name
                </label>
                <input
                  type="text"
                  {...signupRegister('name')}
                  className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                />
                {signupErrors.name && (
                  <p className="mt-1 text-sm text-red-400">
                    {signupErrors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  {...signupRegister('email')}
                  className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
                {signupErrors.email && (
                  <p className="mt-1 text-sm text-red-400">
                    {signupErrors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  {...signupRegister('password')}
                  className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Create a password"
                />
                {signupErrors.password && (
                  <p className="mt-1 text-sm text-red-400">
                    {signupErrors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300">
                  Confirm Password
                </label>
                <input
                  type="password"
                  {...signupRegister('confirmPassword')}
                  className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Confirm your password"
                />
                {signupErrors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-400">
                    {signupErrors.confirmPassword.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl"
              >
                {isLoading ? 'Creating Account...' : 'CREATE ACCOUNT'}
              </button>

              <p className="mt-4 text-sm text-center text-gray-400">
                Already have an account?{' '}
                <button
                  type="button"
                  className="text-blue-400 hover:underline"
                  onClick={() => setShowSignupForm(false)}
                >
                  Login
                </button>
              </p>
            </form>
          ) : /* Reset Password Form */
          showResetForm ? (
            <div className="space-y-4">
              {showResetStep === 1 ? (
                /* Step 1: Enter Email */
                <>
                  <div>
                    <label className="block mb-1 font-medium text-gray-300">
                      Email
                    </label>
                    <input
                      type="email"
                      {...resetRegister('email')}
                      className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your email"
                    />
                    {resetErrors.email && (
                      <p className="mt-1 text-sm text-red-400">
                        {resetErrors.email.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const email =
                        resetRegister('email').value ||
                        (
                          document.querySelector(
                            'input[type="email"]'
                          ) as HTMLInputElement
                        )?.value;
                      if (email) {
                        handleResetRequest({ email });
                      } else {
                        alert('Please enter your email address');
                      }
                    }}
                    disabled={isLoading}
                    className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl"
                  >
                    {isLoading ? 'Sending...' : 'Send Reset Code'}
                  </button>
                </>
              ) : (
                /* Step 2: Enter Code & New Password */
                <form
                  onSubmit={handleResetSubmit(onResetSubmit)}
                  className="space-y-4"
                >
                  {resetErrors.root && (
                    <div className="px-4 py-2 text-sm text-red-300 border border-red-500 bg-red-500/20 rounded-xl">
                      {resetErrors.root.message}
                    </div>
                  )}

                  <div className="px-4 py-3 text-blue-300 border border-blue-500 bg-blue-500/20 rounded-xl">
                    <p className="text-sm">
                      📧 Reset code sent to <strong>{currentEmail}</strong>
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="mb-4 text-sm text-gray-300">
                      Enter the 6-digit reset code:
                    </p>

                    <div className="flex justify-center gap-2 mb-4">
                      {resetCode.map((digit, index) => (
                        <input
                          key={index}
                          id={`reset-code-${index}`}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) =>
                            handleResetCodeInput(index, e.target.value)
                          }
                          className="w-10 h-12 text-xl font-bold text-center text-black bg-white border border-gray-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 font-medium text-gray-300">
                      New Password
                    </label>
                    <input
                      type="password"
                      {...resetRegister('newPassword')}
                      className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter new password"
                    />
                    {resetErrors.newPassword && (
                      <p className="mt-1 text-sm text-red-400">
                        {resetErrors.newPassword.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || resetCode.join('').length !== 6}
                    className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-xl"
                  >
                    {isLoading ? 'Resetting...' : 'Reset Password'}
                  </button>
                </form>
              )}

              <p className="mt-4 text-sm text-center text-gray-400">
                Back to login?{' '}
                <button
                  type="button"
                  className="text-blue-400 hover:underline"
                  onClick={() => {
                    setShowResetForm(false);
                    setShowResetStep(1);
                    setResetCode(['', '', '', '', '', '']);
                  }}
                >
                  Login
                </button>
              </p>
            </div>
          ) : (
            /* Login Form */
            <form
              onSubmit={handleLoginSubmit(onLoginSubmit)}
              className="space-y-4"
            >
              {loginErrors.root && (
                <div className="px-4 py-2 text-sm text-red-300 border border-red-500 bg-red-500/20 rounded-xl">
                  {loginErrors.root.message}
                </div>
              )}

              <div>
                <label className="block mb-1 font-medium text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  {...loginRegister('email')}
                  className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
                {loginErrors.email && (
                  <p className="mt-1 text-sm text-red-400">
                    {loginErrors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  {...loginRegister('password')}
                  className="w-full px-4 py-2 text-black bg-white border border-gray-500 outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your password"
                />
                {loginErrors.password && (
                  <p className="mt-1 text-sm text-red-400">
                    {loginErrors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2 font-semibold text-white transition bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl"
              >
                {isLoading ? 'Logging in...' : 'LOGIN'}
              </button>

              <div className="mt-4 space-y-2 text-sm text-center text-gray-400">
                <p>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    className="text-blue-400 hover:underline"
                    onClick={() => setShowSignupForm(true)}
                  >
                    Sign up
                  </button>
                </p>
                <p>
                  Forgot your password?{' '}
                  <button
                    type="button"
                    className="text-blue-400 hover:underline"
                    onClick={() => setShowResetForm(true)}
                  >
                    Reset
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
