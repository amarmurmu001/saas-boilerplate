export function passwordResetEmail(resetUrl: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #030712; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #030712; padding: 40px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #111827; border-radius: 12px; border: 1px solid #1f2937; overflow: hidden;">
              <tr>
                <td style="padding: 32px; text-align: center; border-bottom: 1px solid #1f2937;">
                  <h1 style="margin: 0; font-size: 24px; font-weight: bold; color: #ffffff;">SaaS<span style="color: #3b82f6;">.</span></h1>
                </td>
              </tr>
              <tr>
                <td style="padding: 40px 32px;">
                  <h2 style="margin: 0 0 16px; font-size: 20px; color: #ffffff;">Reset your password</h2>
                  <p style="margin: 0 0 24px; font-size: 16px; color: #9ca3af; line-height: 1.6;">
                    Click the button below to reset your password. This link will expire in 1 hour.
                  </p>
                  <a href="${resetUrl}" style="display: inline-block; background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 500;">
                    Reset Password
                  </a>
                  <p style="margin: 32px 0 0; font-size: 14px; color: #6b7280; line-height: 1.6;">
                    If you didn't request this, you can safely ignore this email.
                  </p>
                </td>
              </tr>
              <tr>
                <td style="padding: 24px 32px; border-top: 1px solid #1f2937; text-align: center;">
                  <p style="margin: 0; font-size: 12px; color: #6b7280;">
                    © ${new Date().getFullYear()} SaaS Boilerplate. All rights reserved.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}
