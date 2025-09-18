import { MailService } from '@sendgrid/mail';

let mailService: MailService | null = null;

if (process.env.SENDGRID_API_KEY) {
  mailService = new MailService();
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
} else {
  console.warn("Warning: SENDGRID_API_KEY not configured. Email functionality will be disabled.");
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!mailService) {
    console.warn('Email sending skipped: SendGrid not configured');
    return false;
  }
  
  console.log('=== SENDGRID EMAIL DEBUG ===');
  console.log('Attempting to send email with params:');
  console.log('- To:', params.to);
  console.log('- From:', params.from);
  console.log('- Subject:', params.subject);
  console.log('- API Key configured:', !!process.env.SENDGRID_API_KEY);
  console.log('- FROM_EMAIL configured:', !!process.env.FROM_EMAIL);
  
  try {
    const emailData = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    };
    
    console.log('Sending email with SendGrid...');
    const result = await mailService.send(emailData);
    console.log('SendGrid response:', result);
    console.log('EMAIL SENT SUCCESSFULLY!');
    console.log('=== END SENDGRID EMAIL DEBUG ===');
    return true;
  } catch (error: any) {
    console.error('=== SENDGRID EMAIL ERROR ===');
    console.error('Error type:', typeof error);
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);
    console.error('Error response:', error.response?.body);
    if (error.response?.body?.errors) {
      console.error('Detailed errors:', JSON.stringify(error.response.body.errors, null, 2));
    }
    console.error('Full error object:', error);
    console.error('=== END SENDGRID EMAIL ERROR ===');
    return false;
  }
}

// Employee invitation email template
export function generateInvitationEmail(
  firstName: string, 
  lastName: string, 
  invitationToken: string, 
  companyName: string = "HR Connect"
): EmailParams {
  const baseUrl = process.env.REPLIT_DOMAINS || 'http://localhost:5000';
  const invitationUrl = `${baseUrl}/invitation/${invitationToken}`;
  
  return {
    to: '', // Will be set by the caller
    from: (process.env.FROM_EMAIL as string) || 'noreply@test.com', 
    subject: `Welcome to ${companyName} - Complete Your Account Setup`,
    text: `Hi ${firstName},

Welcome to ${companyName}! You've been invited to join our team.

Please click the link below to complete your account setup:
${invitationUrl}

This invitation will expire in 7 days.

If you have any questions, please contact your HR department.

Best regards,
${companyName} HR Team`,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to ${companyName}</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
        <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          
          <!-- Header with Logo and Company Branding -->
          <div style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #db2777 100%); color: white; padding: 40px 30px; text-align: center; position: relative; overflow: hidden;">
            <div style="position: absolute; top: -50px; right: -50px; width: 100px; height: 100px; background: rgba(255,255,255,0.1); border-radius: 50%; z-index: 1;"></div>
            <div style="position: absolute; bottom: -30px; left: -30px; width: 60px; height: 60px; background: rgba(255,255,255,0.1); border-radius: 50%; z-index: 1;"></div>
            
            <div style="position: relative; z-index: 2;">
              <div style="background: rgba(255,255,255,0.2); width: 80px; height: 80px; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px);">
                <div style="font-size: 32px; font-weight: bold;">🏢</div>
              </div>
              <h1 style="margin: 0; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">Welcome to ${companyName}</h1>
              <p style="margin: 15px 0 0 0; font-size: 18px; opacity: 0.95; font-weight: 300;">You're invited to join our professional team</p>
            </div>
          </div>
          
          <!-- Main Content -->
          <div style="padding: 50px 40px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h2 style="color: #1e293b; margin: 0 0 15px 0; font-size: 28px; font-weight: 600;">Hi ${firstName}! 👋</h2>
              <p style="color: #64748b; font-size: 18px; line-height: 1.6; margin: 0;">
                Congratulations! You've been selected to join <strong style="color: #2563eb;">${companyName}</strong>.<br>
                We're thrilled to welcome you to our team.
              </p>
            </div>
            
            <!-- Professional CTA Section -->
            <div style="text-align: center; margin: 50px 0;">
              <div style="background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%); padding: 30px; border-radius: 15px; border: 1px solid #e2e8f0; margin-bottom: 25px;">
                <h3 style="color: #334155; margin: 0 0 15px 0; font-size: 20px; font-weight: 600;">Ready to Get Started?</h3>
                <p style="color: #64748b; margin: 0 0 25px 0; font-size: 16px;">Click the button below to create your account and join the team</p>
                
                <a href="${invitationUrl}" style="
                  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
                  color: white;
                  text-decoration: none;
                  padding: 18px 40px;
                  border-radius: 8px;
                  font-size: 18px;
                  font-weight: 600;
                  display: inline-block;
                  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
                  transition: all 0.3s ease;
                  letter-spacing: 0.5px;
                  border: none;
                ">
                  🚀 Complete Account Setup
                </a>
              </div>
            </div>
            
            <!-- Process Steps -->
            <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 30px; border-radius: 15px; margin: 40px 0; border: 1px solid #fbbf24;">
              <h3 style="color: #92400e; margin: 0 0 20px 0; font-size: 20px; font-weight: 600; text-align: center;">📋 Quick Setup Process</h3>
              <div style="display: grid; gap: 15px;">
                <div style="display: flex; align-items: center; gap: 15px;">
                  <div style="background: #f59e0b; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">1</div>
                  <span style="color: #92400e; font-weight: 500;">Click the "Complete Account Setup" button</span>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                  <div style="background: #f59e0b; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">2</div>
                  <span style="color: #92400e; font-weight: 500;">Create your secure password</span>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                  <div style="background: #f59e0b; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">3</div>
                  <span style="color: #92400e; font-weight: 500;">Complete your profile information</span>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                  <div style="background: #10b981; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">✓</div>
                  <span style="color: #92400e; font-weight: 500;">Start accessing your employee portal</span>
                </div>
              </div>
            </div>
            
            <!-- Important Information -->
            <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 10px; padding: 25px; margin: 30px 0;">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                <div style="font-size: 20px;">⚠️</div>
                <h4 style="color: #dc2626; margin: 0; font-size: 18px; font-weight: 600;">Important Information</h4>
              </div>
              <ul style="color: #991b1b; margin: 0; padding-left: 20px; line-height: 1.6;">
                <li style="margin-bottom: 8px;">This invitation expires in <strong>7 days</strong></li>
                <li style="margin-bottom: 8px;">Complete your setup as soon as possible to avoid delays</li>
                <li>Contact HR if you encounter any issues during setup</li>
              </ul>
            </div>
            
            <!-- Support Section -->
            <div style="text-align: center; margin: 40px 0;">
              <div style="background: #f8fafc; padding: 25px; border-radius: 10px; border: 1px solid #e2e8f0;">
                <h4 style="color: #334155; margin: 0 0 15px 0; font-size: 18px; font-weight: 600;">Need Help? 🤝</h4>
                <p style="color: #64748b; margin: 0; font-size: 16px; line-height: 1.6;">
                  Our HR team is here to assist you with any questions or technical support you may need during the setup process.
                </p>
              </div>
            </div>
            
            <!-- Professional Closing -->
            <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 1px solid #e2e8f0;">
              <p style="color: #64748b; font-size: 16px; line-height: 1.6; margin: 0 0 15px 0;">
                We look forward to working with you and welcome you to the ${companyName} family!
              </p>
              <p style="color: #334155; font-size: 16px; font-weight: 600; margin: 0;">
                Best regards,<br>
                <span style="color: #2563eb; font-weight: 700;">${companyName} HR Team</span>
              </p>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="background: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; font-size: 14px; margin: 0 0 15px 0; line-height: 1.5;">
              If the button above doesn't work, you can copy and paste this link into your browser:
            </p>
            <a href="${invitationUrl}" style="color: #2563eb; font-size: 14px; word-break: break-all; text-decoration: underline;">${invitationUrl}</a>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
              <p style="color: #94a3b8; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} ${companyName}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  };
}