// Email service for Alumni Connect system
let sgMail = null

try {
  if (process.env.SENDGRID_API_KEY) {
    sgMail = require('@sendgrid/mail')
    sgMail.setApiKey(process.env.SENDGRID_API_KEY)
  }
} catch (error) {
  console.log('SendGrid not configured - email notifications disabled')
}

export const sendInterestNotification = async (recipientEmail, userName, startupName, startupId) => {
  if (!sgMail) {
    console.log('Email notification skipped - SendGrid not configured')
    return { success: false, message: 'SendGrid not configured' }
  }

  const msg = {
    to: recipientEmail,
    from: process.env.SENDER_EMAIL || 'alumni-connect@yourdomain.com',
    subject: `${userName} is interested in your startup: ${startupName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Interest in Your Startup!</h2>
        <p>Great news! <strong>${userName}</strong> has expressed interest in your startup idea:</p>
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #1e40af; margin-top: 0;">${startupName}</h3>
          <p style="color: #64748b;">Someone from your alumni network wants to connect with you about this opportunity.</p>
        </div>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${process.env.NEXT_PUBLIC_BASE_URL}/startups/${startupId}" 
             style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            View Startup Details
          </a>
        </div>
        <p style="color: #64748b; font-size: 14px;">
          You can reach out to ${userName} to discuss this opportunity further.
        </p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">
        <p style="color: #94a3b8; font-size: 12px;">
          This email was sent by ${process.env.NEXT_PUBLIC_APP_NAME || 'Alumni Connect System'}
        </p>
      </div>
    `
  }

  try {
    await sgMail.send(msg)
    return { success: true, message: 'Email sent successfully' }
  } catch (error) {
    console.error('Email sending failed:', error)
    return { success: false, message: 'Failed to send email', error: error.message }
  }
}

export const sendLoginAlert = async (userEmail, userName, loginDetails) => {
  if (!sgMail) {
    console.log('Login alert skipped - SendGrid not configured')
    return { success: false, message: 'SendGrid not configured' }
  }

  const msg = {
    to: userEmail,
    from: process.env.SENDER_EMAIL || 'alumni-connect@yourdomain.com',
    subject: 'New Login to Your Alumni Connect Account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Security Alert: New Login Detected</h2>
        <p>Hello ${userName},</p>
        <p>We detected a new login to your Alumni Connect account:</p>
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Time:</strong> ${loginDetails.timestamp}</p>
          <p><strong>Device:</strong> ${loginDetails.device || 'Unknown device'}</p>
          <p><strong>Location:</strong> ${loginDetails.location || 'Unknown location'}</p>
        </div>
        <p>If this was you, no action is needed. If you don't recognize this login, please secure your account immediately.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${process.env.NEXT_PUBLIC_BASE_URL}/settings/security" 
             style="background-color: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Secure My Account
          </a>
        </div>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">
        <p style="color: #94a3b8; font-size: 12px;">
          This is an automated security notification from ${process.env.NEXT_PUBLIC_APP_NAME || 'Alumni Connect System'}
        </p>
      </div>
    `
  }

  try {
    await sgMail.send(msg)
    return { success: true, message: 'Login alert sent successfully' }
  } catch (error) {
    console.error('Login alert failed:', error)
    return { success: false, message: 'Failed to send login alert', error: error.message }
  }
}