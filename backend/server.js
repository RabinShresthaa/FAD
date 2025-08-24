const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();

app.use(cors());
app.use(express.json());

// Store users, verification codes, and reset tokens in memory
let registeredUsers = {};
let verificationCodes = {};
let resetTokens = {}; // NEW: For password reset

// 📧 EMAIL CONFIGURATION
const emailConfig = {
  service: 'gmail',
  auth: {
    user: 'fadadvertise@gmail.com',
    pass: 'xqtruuffwtmuviep'
  }
};

// Create email transporter
const transporter = nodemailer.createTransport(emailConfig);

// Function to generate random 6-digit code
function generateVerificationCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// NEW: Function to generate reset token
function generateResetToken() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Enhanced function to send verification email
async function sendVerificationEmail(email, code) {
  console.log('\n🔍 === EMAIL DEBUGGING START ===');
  console.log(`📧 Target email: ${email}`);
  console.log(`📧 From email: ${emailConfig.auth.user}`);
  console.log(`📧 Verification code: ${code}`);
  console.log(`📧 Gmail app password length: ${emailConfig.auth.pass.length} characters`);

  const mailOptions = {
    from: emailConfig.auth.user,
    to: email,
    subject: 'FAD - Email Verification Code',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px 20px; text-align: center; }
          .logo { width: 60px; height: 60px; background-color: #4285f4; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 15px; font-size: 24px; font-weight: bold; }
          .content { padding: 30px; text-align: center; }
          .code-box { background-color: #f8f9fa; border: 2px solid #4285f4; border-radius: 10px; padding: 20px; margin: 20px 0; display: inline-block; }
          .code { font-size: 32px; font-weight: bold; color: #4285f4; letter-spacing: 5px; font-family: 'Courier New', monospace; }
          .footer { background-color: #f8f9fa; padding: 20px; text-align: center; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">FAD</div>
            <h1>Email Verification</h1>
            <p>Followers of Advertisement</p>
          </div>
          <div class="content">
            <h2>Verify Your Email Address</h2>
            <p>Thank you for registering with FAD! Please use the verification code below:</p>
            
            <div class="code-box">
              <div class="code">${code}</div>
            </div>
            
            <p>This code will expire in 5 minutes for security reasons.</p>
            <p>If you didn't request this verification, please ignore this email.</p>
          </div>
          <div class="footer">
            <p>© 2024 FAD - Followers of Advertisement</p>
            <p>This is an automated email, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  console.log(`📧 Mail options configured for: ${mailOptions.to}`);

  try {
    console.log('📧 Attempting to send email...');
    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ EMAIL SENT SUCCESSFULLY!');
    console.log(`📧 Message ID: ${info.messageId}`);
    console.log(`📧 Response: ${info.response}`);
    console.log(`📧 Envelope: ${JSON.stringify(info.envelope)}`);
    console.log(`📧 Accepted recipients: ${info.accepted}`);
    console.log(`📧 Rejected recipients: ${info.rejected}`);
    console.log('🔍 === EMAIL DEBUGGING END ===\n');
    
    return true;
  } catch (error) {
    console.error('❌ EMAIL SENDING FAILED!');
    console.error(`❌ Error code: ${error.code}`);
    console.error(`❌ Error message: ${error.message}`);
    console.error(`❌ Command: ${error.command}`);
    console.error(`❌ Response: ${error.response}`);
    console.error(`❌ Full error:`, error);
    console.log('🔍 === EMAIL DEBUGGING END ===\n');
    
    return false;
  }
}

// NEW: Function to send password reset email
async function sendPasswordResetEmail(email, resetCode) {
  console.log('\n🔍 === RESET EMAIL DEBUGGING START ===');
  console.log(`📧 Target email: ${email}`);
  console.log(`📧 Reset code: ${resetCode}`);

  const mailOptions = {
    from: emailConfig.auth.user,
    to: email,
    subject: 'FAD - Password Reset Code',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; padding: 30px 20px; text-align: center; }
          .logo { width: 60px; height: 60px; background-color: #ff6b6b; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 15px; font-size: 24px; font-weight: bold; }
          .content { padding: 30px; text-align: center; }
          .code-box { background-color: #f8f9fa; border: 2px solid #ff6b6b; border-radius: 10px; padding: 20px; margin: 20px 0; display: inline-block; }
          .code { font-size: 32px; font-weight: bold; color: #ff6b6b; letter-spacing: 5px; font-family: 'Courier New', monospace; }
          .footer { background-color: #f8f9fa; padding: 20px; text-align: center; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">FAD</div>
            <h1>Password Reset</h1>
            <p>Followers of Advertisement</p>
          </div>
          <div class="content">
            <h2>Reset Your Password</h2>
            <p>We received a request to reset your password for your FAD account.</p>
            <p>Please use the reset code below:</p>
            
            <div class="code-box">
              <div class="code">${resetCode}</div>
            </div>
            
            <p>This code will expire in 10 minutes for security reasons.</p>
            <p>If you didn't request this reset, please ignore this email.</p>
          </div>
          <div class="footer">
            <p>© 2024 FAD - Followers of Advertisement</p>
            <p>This is an automated email, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    console.log('📧 Attempting to send reset email...');
    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ RESET EMAIL SENT SUCCESSFULLY!');
    console.log(`📧 Message ID: ${info.messageId}`);
    console.log('🔍 === RESET EMAIL DEBUGGING END ===\n');
    
    return true;
  } catch (error) {
    console.error('❌ RESET EMAIL SENDING FAILED!');
    console.error(`❌ Error message: ${error.message}`);
    console.log('🔍 === RESET EMAIL DEBUGGING END ===\n');
    
    return false;
  }
}

// Enhanced email configuration test
async function testEmailConfig() {
  try {
    console.log('\n🔧 === TESTING EMAIL CONFIGURATION ===');
    console.log(`📧 Gmail account: ${emailConfig.auth.user}`);
    console.log(`📧 App password length: ${emailConfig.auth.pass.length} characters`);
    console.log('🔧 Verifying transporter...');
    
    await transporter.verify();
    
    console.log('✅ EMAIL CONFIGURATION IS VALID!');
    console.log('✅ Ready to send real emails!');
    console.log('🔧 === EMAIL TEST COMPLETE ===\n');
    
    return true;
  } catch (error) {
    console.error('\n❌ === EMAIL CONFIGURATION ERROR ===');
    console.error(`❌ Error: ${error.message}`);
    console.error(`❌ Code: ${error.code}`);
    console.error(`❌ Full error:`, error);
    console.error('📧 Please check your Gmail credentials and App Password');
    console.error('📧 Make sure 2FA is enabled and you\'re using an App Password');
    console.error('❌ === EMAIL TEST FAILED ===\n');
    
    return false;
  }
}

// Test email config when server starts
testEmailConfig();

// Add Gmail test endpoint
app.get('/api/test-gmail', async (req, res) => {
  try {
    console.log('🧪 Testing Gmail connection...');
    await transporter.verify();
    console.log('✅ Gmail connection successful!');
    
    res.json({
      success: true,
      message: 'Gmail connection is working!',
      config: {
        user: emailConfig.auth.user,
        passwordLength: emailConfig.auth.pass.length
      }
    });
  } catch (error) {
    console.error('❌ Gmail connection failed:', error.message);
    res.status(500).json({
      success: false,
      message: 'Gmail connection failed: ' + error.message,
      error: error.code
    });
  }
});

// Add a test email endpoint
app.post('/api/test-email', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    console.log(`🧪 === MANUAL EMAIL TEST ===`);
    console.log(`🧪 Testing email to: ${email}`);
    
    const testCode = '123456';
    const emailSent = await sendVerificationEmail(email, testCode);
    
    if (emailSent) {
      res.json({ 
        success: true, 
        message: `✅ Test email sent successfully to ${email}!`,
        code: testCode // Only for testing - remove in production
      });
    } else {
      res.status(500).json({ 
        success: false, 
        message: '❌ Failed to send test email. Check server logs.' 
      });
    }
  } catch (error) {
    console.error('❌ Test email error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Test email error: ' + error.message
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server working!' });
});

app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log('📝 Registration request:', { name, email });
    
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required'
      });
    }
    
    // Check if user already exists
    if (registeredUsers[email]) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }
    
    registeredUsers[email] = {
      name,
      email,
      password,
      verified: false,
      registeredAt: new Date()
    };
    
    console.log(`📝 User registered: ${email}`);
    
    res.json({ 
      success: true, 
      message: 'Registration successful! Please check your email for verification code.',
      user: {
        email: email,
        verified: false
      }
    });
  } catch (error) {
    console.error('❌ Registration error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Registration error: ' + error.message
    });
  }
});

// Send verification email endpoint
app.post('/api/auth/send-verification', async (req, res) => {
  try {
    const { email } = req.body;
    console.log(`\n📧 === VERIFICATION EMAIL REQUEST ===`);
    console.log(`📧 Send verification request for: ${email}`);
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    const code = generateVerificationCode();
    
    verificationCodes[email] = {
      code: code,
      createdAt: new Date()
    };
    
    console.log(`📧 Generated verification code: ${code} for ${email}`);
    
    const emailSent = await sendVerificationEmail(email, code);
    
    if (emailSent) {
      console.log(`✅ Verification email process completed for: ${email}`);
      res.json({
        success: true,
        message: `✅ Verification code sent to ${email}`,
        email: email
      });
    } else {
      console.log(`❌ Verification email failed for: ${email}`);
      res.status(500).json({
        success: false,
        message: '❌ Failed to send verification email. Please check email configuration.'
      });
    }
  } catch (error) {
    console.error('❌ CRITICAL ERROR in /api/auth/send-verification:');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message
    });
  }
});

app.post('/api/auth/verify-email', (req, res) => {
  try {
    const { email, code } = req.body;
    console.log('🔍 Email verification request:', { email, code });
    
    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message: 'Email and code are required'
      });
    }
    
    const storedCode = verificationCodes[email];
    
    if (!storedCode) {
      return res.status(400).json({
        success: false,
        message: 'No verification code found. Please request a new one.'
      });
    }
    
    if (storedCode.code !== code) {
      return res.status(400).json({
        success: false,
        message: 'Invalid verification code. Please try again.'
      });
    }
    
    const now = new Date();
    const codeAge = (now - storedCode.createdAt) / 1000 / 60;
    
    if (codeAge > 5) {
      delete verificationCodes[email];
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired. Please request a new one.'
      });
    }
    
    if (registeredUsers[email]) {
      registeredUsers[email].verified = true;
    }
    
    delete verificationCodes[email];
    
    res.json({
      success: true,
      message: 'Email verified successfully!',
      user: {
        email: email,
        verified: true
      },
      token: 'jwt-token-' + Date.now()
    });
  } catch (error) {
    console.error('❌ Email verification error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Verification error: ' + error.message
    });
  }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔐 Login request:', { email });
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    const user = registeredUsers[email];
    
    if (user && user.password === password) {
      if (user.verified) {
        res.json({
          success: true,
          message: 'Login successful!',
          user: {
            id: 1,
            email: user.email,
            name: user.name,
            verified: true
          },
          token: 'jwt-token-' + Date.now()
        });
      } else {
        res.status(400).json({
          success: false,
          message: 'Please verify your email first',
          needsVerification: true
        });
      }
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
  } catch (error) {
    console.error('❌ Login error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Login error: ' + error.message
    });
  }
});

// NEW: Request password reset endpoint
app.post('/api/auth/request-reset', async (req, res) => {
  try {
    const { email } = req.body;
    console.log(`\n🔄 === PASSWORD RESET REQUEST ===`);
    console.log(`📧 Reset request for: ${email}`);
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    // Check if user exists (but don't reveal if they don't for security)
    const userExists = registeredUsers[email];
    
    if (userExists) {
      const resetCode = generateVerificationCode(); // Using 6-digit code like verification
      
      resetTokens[email] = {
        code: resetCode,
        createdAt: new Date()
      };
      
      console.log(`📧 Generated reset code: ${resetCode} for ${email}`);
      
      const emailSent = await sendPasswordResetEmail(email, resetCode);
      
      if (emailSent) {
        console.log(`✅ Reset email sent successfully to: ${email}`);
      }
    }
    
    // Always return success message for security (don't reveal if email exists)
    res.json({
      success: true,
      message: 'If an account with this email exists, you will receive a password reset code.',
      email: email
    });
    
  } catch (error) {
    console.error('❌ Password reset request error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Reset request error: ' + error.message
    });
  }
});

// NEW: Verify reset code and allow password reset
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;
    console.log('🔐 Password reset attempt:', { email, code });
    
    if (!email || !code || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email, code, and new password are required'
      });
    }
    
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long'
      });
    }
    
    const storedResetCode = resetTokens[email];
    
    if (!storedResetCode) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset code.'
      });
    }
    
    if (storedResetCode.code !== code) {
      return res.status(400).json({
        success: false,
        message: 'Invalid reset code.'
      });
    }
    
    const now = new Date();
    const codeAge = (now - storedResetCode.createdAt) / 1000 / 60;
    
    // Reset code expires after 10 minutes
    if (codeAge > 10) {
      delete resetTokens[email];
      return res.status(400).json({
        success: false,
        message: 'Reset code has expired. Please request a new one.'
      });
    }
    
    // Update user password
    if (registeredUsers[email]) {
      registeredUsers[email].password = newPassword;
      registeredUsers[email].passwordResetAt = new Date();
    }
    
    // Clean up the used reset code
    delete resetTokens[email];
    
    console.log(`✅ Password reset successful for: ${email}`);
    
    res.json({
      success: true,
      message: 'Password has been reset successfully! You can now login with your new password.',
      email: email
    });
  } catch (error) {
    console.error('❌ Password reset error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Password reset error: ' + error.message
    });
  }
});

app.post('/api/auth/resend-verification', async (req, res) => {
  try {
    const { email } = req.body;
    console.log(`\n🔄 === RESEND VERIFICATION REQUEST ===`);
    console.log(`📧 Resend verification request for: ${email}`);
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }
    
    const newCode = generateVerificationCode();
    
    verificationCodes[email] = {
      code: newCode,
      createdAt: new Date()
    };
    
    console.log(`📧 Generated new verification code: ${newCode} for ${email}`);
    
    const emailSent = await sendVerificationEmail(email, newCode);
    
    if (emailSent) {
      console.log(`✅ Resend verification email completed for: ${email}`);
      res.json({
        success: true,
        message: `✅ New verification code sent to ${email}`,
        email: email
      });
    } else {
      console.log(`❌ Resend verification email failed for: ${email}`);
      res.status(500).json({
        success: false,
        message: '❌ Failed to send verification email. Please try again.'
      });
    }
  } catch (error) {
    console.error('❌ Resend verification error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Resend error: ' + error.message
    });
  }
});

app.listen(3000, () => {
  console.log('\n🚀 === SERVER STARTED ===');
  console.log('🚀 Server running on port 3000');
  console.log('📧 Real email service configured with Gmail');
  console.log(`🔧 Gmail user: ${emailConfig.auth.user}`);
  console.log(`🔧 App password: ${emailConfig.auth.pass.substring(0, 4)}****** (${emailConfig.auth.pass.length} chars)`);
  console.log('🚀 === SERVER READY ===\n');
});

module.exports = app;