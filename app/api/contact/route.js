import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json()

    // Create transporter with Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,     // Your Gmail address
        pass: process.env.EMAIL_PASS      // Your App Password (16 characters)
      }
    })

    // Email to yourself
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,         // Send to yourself
      replyTo: email,                     // User's email for easy reply
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #06b6d4; border-bottom: 3px solid #06b6d4; padding-bottom: 10px;">New Contact Form Submission</h2>
            
            <div style="margin: 20px 0;">
              <p style="margin: 10px 0;"><strong style="color: #333;">Name:</strong> <span style="color: #666;">${name}</span></p>
              <p style="margin: 10px 0;"><strong style="color: #333;">Email:</strong> <span style="color: #666;">${email}</span></p>
              <p style="margin: 10px 0;"><strong style="color: #333;">Subject:</strong> <span style="color: #666;">${subject}</span></p>
            </div>
            
            <div style="background-color: #f9f9f9; padding: 20px; border-radius: 5px; margin-top: 20px;">
              <p style="margin: 0 0 10px 0;"><strong style="color: #333;">Message:</strong></p>
              <p style="color: #666; line-height: 1.6;">${message}</p>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #999; font-size: 12px;">
              <p>This email was sent from your portfolio contact form</p>
            </div>
          </div>
        </div>
      `
    })

    return NextResponse.json({ success: true, message: 'Email sent successfully!' })
    
  } catch (error) {
    console.error('Email error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to send email' 
    }, { status: 500 })
  }
}