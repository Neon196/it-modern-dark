import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()

    const errors = []

    if (!body.name || body.name.trim().length < 2) {
      errors.push('Name is required (min 2 characters)')
    }

    if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      errors.push('A valid email is required')
    }

    if (!body.message || body.message.trim().length < 10) {
      errors.push('Message is required (min 10 characters)')
    }

    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(', ') }, { status: 400 })
    }

    // Log submission (replace with your email service in production)
    console.log('Contact form submission:', {
      name: body.name,
      email: body.email,
      company: body.company || 'N/A',
      message: body.message,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: 'Thank you for your message. We will get back to you within 24 hours.',
    })
  } catch {
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
