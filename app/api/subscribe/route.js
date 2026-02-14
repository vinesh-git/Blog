import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // ConvertKit API Integration
    const CONVERTKIT_API_KEY = process.env.CONVERTKIT_API_KEY;
    const CONVERTKIT_FORM_ID = process.env.CONVERTKIT_FORM_ID;

    if (CONVERTKIT_API_KEY && CONVERTKIT_FORM_ID) {
      const response = await fetch(
        `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            api_key: CONVERTKIT_API_KEY,
            email,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('ConvertKit API error');
      }

      return NextResponse.json(
        { message: 'Successfully subscribed!' },
        { status: 200 }
      );
    }

    // Mailchimp API Integration (alternative)
    const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
    const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;
    const MAILCHIMP_SERVER = process.env.MAILCHIMP_SERVER; // e.g., 'us1'

    if (MAILCHIMP_API_KEY && MAILCHIMP_LIST_ID && MAILCHIMP_SERVER) {
      const response = await fetch(
        `https://${MAILCHIMP_SERVER}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${MAILCHIMP_API_KEY}`,
          },
          body: JSON.stringify({
            email_address: email,
            status: 'subscribed',
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        // Handle already subscribed
        if (error.title === 'Member Exists') {
          return NextResponse.json(
            { message: 'You are already subscribed!' },
            { status: 200 }
          );
        }
        throw new Error('Mailchimp API error');
      }

      return NextResponse.json(
        { message: 'Successfully subscribed!' },
        { status: 200 }
      );
    }

    // If no email service is configured, log to console
    console.log(`Newsletter signup: ${email}`);
    
    // In production, you might want to save to database
    // or return an error if no email service is configured
    return NextResponse.json(
      { 
        message: 'Email service not configured. Please add CONVERTKIT_API_KEY or MAILCHIMP_API_KEY to environment variables.' 
      },
      { status: 500 }
    );

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}
