import { NextRequest, NextResponse } from 'next/server';
import { SendSmtpEmail, TransactionalEmailsApi, TransactionalEmailsApiApiKeys } from '@getbrevo/brevo';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, phone, serviceType, message } = body;

        // Validate required fields
        if (!name || !email || !message || !serviceType) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        const brevoApiKey = process.env.BREVO_API_KEY;
        const adminEmail = process.env.ADMIN_EMAIL;

        if (!brevoApiKey || !adminEmail) {
            console.error('Missing environment variables:', {
                hasApiKey: !!brevoApiKey,
                hasAdminEmail: !!adminEmail
            });
            return NextResponse.json(
                { error: 'Server configuration error' },
                { status: 500 }
            );
        }

        // Initialize Brevo API
        const apiInstance = new TransactionalEmailsApi();
        apiInstance.setApiKey(TransactionalEmailsApiApiKeys.apiKey, brevoApiKey);

        // Customer Email
        const customerSendEmail = new SendSmtpEmail();
        customerSendEmail.templateId = 2;
        customerSendEmail.params = {
            fullName: name,
            customerEmail: email,
            customerPhone: phone,
            serviceType,
            message,
        };
        customerSendEmail.to = [{ email, name }];

        // Admin Email
        const adminSendEmail = new SendSmtpEmail();
        adminSendEmail.templateId = 1;
        adminSendEmail.params = {
            fullName: name,
            customerEmail: email,
            customerPhone: phone,
            serviceType,
            message,
        };
        adminSendEmail.to = [{ email: adminEmail, name: 'Alvipicks' }];
        adminSendEmail.replyTo = { email, name };

        // Send both emails
        await apiInstance.sendTransacEmail(customerSendEmail);
        await apiInstance.sendTransacEmail(adminSendEmail);

        return NextResponse.json(
            { message: 'Emails sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json(
            { error: 'Failed to send email' },
            { status: 500 }
        );
    }
}
