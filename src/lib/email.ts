interface SendInquiryEmailParams {
  inquiryId: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  countryOrArea: string;
  productOrCategoryInterest?: string;
  estimatedQuantity?: string;
  preferredPackaging?: string;
  message: string;
  recipientEmail?: string;
}

/**
 * Send inquiry notification email to Binca management and confirmation to buyer
 * Does NOT throw errors - returns success/failure boolean and error message so caller can log it in MongoDB
 */
export async function sendInquiryNotification(
  params: SendInquiryEmailParams
): Promise<{ success: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const targetEmail =
    params.recipientEmail ||
    process.env.INQUIRY_NOTIFICATION_EMAIL ||
    'inquiries@bincainternational.com';
  const fromEmail = process.env.EMAIL_FROM || 'Binca Inquiries <onboarding@resend.dev>';

  if (!apiKey) {
    console.info(
      `[Transactional Email] RESEND_API_KEY not configured. Simulated dispatch for Inquiry #${params.inquiryId} to ${targetEmail}`
    );
    return {
      success: false,
      error: 'RESEND_API_KEY environment variable not configured. Email logged to system console.',
    };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [targetEmail],
        reply_to: params.email,
        subject: `[New B2B Inquiry #${params.inquiryId.slice(-6)}] ${params.companyName} - ${params.productOrCategoryInterest || 'General Inquiry'}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="background-color: #0d3826; padding: 15px; border-radius: 6px; color: #ffffff; text-align: center;">
              <h2 style="margin: 0; font-size: 20px;">Binca International — New B2B Inquiry</h2>
            </div>
            
            <div style="padding: 20px 0;">
              <p><strong>Customer Name:</strong> ${params.customerName}</p>
              <p><strong>Company:</strong> ${params.companyName}</p>
              <p><strong>Email:</strong> <a href="mailto:${params.email}">${params.email}</a></p>
              <p><strong>Telephone / WhatsApp:</strong> ${params.phone}</p>
              <p><strong>Area / Country:</strong> ${params.countryOrArea}</p>
              <p><strong>Product / Category of Interest:</strong> ${params.productOrCategoryInterest || 'Not specified'}</p>
              <p><strong>Estimated Quantity:</strong> ${params.estimatedQuantity || 'Not specified'}</p>
              <p><strong>Preferred Packaging / Specs:</strong> ${params.preferredPackaging || 'Standard'}</p>
              
              <div style="margin-top: 15px; padding: 15px; background: #f9f9f9; border-left: 4px solid #0d3826; border-radius: 4px;">
                <strong>Message:</strong>
                <p style="white-space: pre-wrap; margin-top: 8px;">${params.message}</p>
              </div>
            </div>

            <div style="text-align: center; border-top: 1px solid #eee; padding-top: 15px; color: #777; font-size: 12px;">
              Manage this inquiry in your Binca Admin CMS Dashboard.
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const errMsg = errData.message || `Resend API returned status ${res.status}`;
      console.error('Failed to dispatch transactional email:', errMsg);
      return { success: false, error: errMsg };
    }

    return { success: true };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown email dispatch error';
    console.error('Error dispatching transactional email:', errorMsg);
    return { success: false, error: errorMsg };
  }
}
