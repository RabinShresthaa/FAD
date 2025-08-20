const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();

app.use(cors());
app.use(express.json());

// Store users and verification codes in memory
let registeredUsers = {};
let verificationCodes = {};

// 📧 EMAIL CONFIGURATION
const emailConfig = {
  service: 'gmail',
  auth: {
    user: 'fadadvertise@gmail.com',
    pass: 'jgucvaqoygntgyxmwq'
  }
};

// Create email transporter - CORRECT METHOD NAME
const transporter = nodemailer.createTransport(emailConfig);

// Function to generate random 6-digit code
function generateVerificationCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Function to send verification email
async function sendVerificationEmail(email, code) {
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

  try {
    console.log(`📧 Sending email to: ${email}`);
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', info.messageId);
    return true;
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    return false;
  }
}

// Test email configuration on startup
async function testEmailConfig() {
  try {
    console.log('🔧 Testing email configuration...');
    await transporter.verify();
    console.log('✅ Email configuration is valid - ready to send real emails!');
  } catch (error) {
    console.error('❌ Email configuration error:', error.message);
    console.error('📧 Please check your Gmail credentials and App Password');
  }
}

// Test email config when server starts
testEmailConfig();

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server working!' });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Registration request:', { name, email });
  
  registeredUsers[email] = {
    name,
    email,
    password,
    verified: false,
    registeredAt: new Date()
  };
  
  res.json({ 
    success: true, 
    message: 'Registration successful! Please check your email for verification code.',
    user: {
      email: email,
      verified: false
    }
  });
});

app.post('/api/auth/send-verification', async (req, res) => {
  const { email } = req.body;
  console.log('📧 Send verification request for:', email);
  
  const code = generateVerificationCode();
  
  verificationCodes[email] = {
    code: code,
    createdAt: new Date()
  };
  
  console.log(`📧 Generated code ${code} for ${email}`);
  
  const emailSent = await sendVerificationEmail(email, code);
  
  if (emailSent) {
    res.json({
      success: true,
      message: `✅ Verification code sent to ${email}`,
      email: email
    });
  } else {
    res.status(500).json({
      success: false,
      message: '❌ Failed to send verification email. Please check email configuration.'
    });
  }
});

app.post('/api/auth/verify-email', (req, res) => {
  const { email, code } = req.body;
  console.log('Email verification request:', { email, code });
  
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
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Login request:', { email });
  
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
});

app.post('/api/auth/resend-verification', async (req, res) => {
  const { email } = req.body;
  console.log('📧 Resend verification request for:', email);
  
  const newCode = generateVerificationCode();
  
  verificationCodes[email] = {
    code: newCode,
    createdAt: new Date()
  };
  
  console.log(`📧 Generated new code ${newCode} for ${email}`);
  
  const emailSent = await sendVerificationEmail(email, newCode);
  
  if (emailSent) {
    res.json({
      success: true,
      message: `✅ New verification code sent to ${email}`,
      email: email
    });
  } else {
    res.status(500).json({
      success: false,
      message: '❌ Failed to send verification email. Please try again.'
    });
  }
});

app.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
  console.log('📧 Real email service configured with Gmail');
  console.log('🔧 Gmail user:', emailConfig.auth.user);
});

module.exports = app;