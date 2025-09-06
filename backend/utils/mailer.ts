import nodemailer from "nodemailer";

interface EmailConfig {
  service: string;
  auth: {
    user: string;
    pass: string;
  };
}

const emailConfig: EmailConfig = {
  service: "gmail",
  auth: {
    user: "fadadvertise@gmail.com",
    pass: "xqtruuffwtmuviep",
  },
};

export const transporter = nodemailer.createTransport(emailConfig);

export async function testEmailConfig(): Promise<boolean> {
  try {
    console.log("\n🔧 === TESTING EMAIL CONFIGURATION ===");
    console.log(`📧 Gmail account: ${emailConfig.auth.user}`);
    console.log(
      `📧 App password length: ${emailConfig.auth.pass.length} characters`
    );
    console.log("🔧 Verifying transporter...");

    await transporter.verify();

    console.log("✅ EMAIL CONFIGURATION IS VALID!");
    console.log("✅ Ready to send real emails!");
    console.log("🔧 === EMAIL TEST COMPLETE ===\n");

    return true;
  } catch (error: any) {
    console.error("\n❌ === EMAIL CONFIGURATION ERROR ===");
    console.error(`❌ Error: ${error.message}`);
    console.error(`❌ Code: ${error.code}`);
    console.error("📧 Please check your Gmail credentials and App Password");
    console.error(
      "📧 Make sure 2FA is enabled and you're using an App Password"
    );
    console.error("❌ === EMAIL TEST FAILED ===\n");

    return false;
  }
}

export async function sendVerificationEmail(
  email: string,
  code: string
): Promise<boolean> {
  const mailOptions: nodemailer.SendMailOptions = {
    from: emailConfig.auth.user,
    to: email,
    subject: "Test Email from FAD",
    html: `<div style="text-align:center;">
             <h2>Test Email</h2>
             <p>Your verification code: <strong>${code}</strong></p>
           </div>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${email}`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to send email to ${email}`, error);
    return false;
  }
}
