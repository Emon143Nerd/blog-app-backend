import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import nodemailer from "nodemailer"


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: process.env.APP_USER,
    pass: process.env.APP_PASS,
  },
});

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    trustedOrigins: [process.env.APP_URL!],
    user:{
      additionalFields:{
        role: {
          type: "string",
          defaultValue:"USER",
          required: false
        },
        phone:{
          type: "string",
          required: false
        },
        status:{
          type: "string",
          defaultValue: "ACTIVE",
          required : false
        }
      }
    },
    emailAndPassword: { 
    enabled: true, 
    autoSignIn:false,
    requireEmailVerification:true,
  }, 
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ( { user, url, token }, request) => {
    const verificationUrl = `${process.env.APP_URL}/verify-email?token=${token}`
    const info = await transporter.sendMail({
    from: '"Prisma Blog" <prismablog@ethereal.email>',
    to: user.email,
    subject: "Hello ✔",
    text: "Hello world?", // Plain-text version of the message
    html: `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>Email Verification</title>
  </head>

  <body style="font-family: Arial, sans-serif; background:#f4f4f4; padding:40px;">
    
    <table align="center" width="500" style="background:white; padding:30px; border-radius:10px;">
      <tr>
        <td align="center">
          <h2 style="color:#333;">Verify Your Email</h2>
        </td>
      </tr>

      <tr>
        <td>
          <p style="font-size:16px; color:#555;">
          Hello ${user.name} <br>
            Thanks for signing up for <b>Prisma Blog</b>.
          </p>

          <p style="font-size:16px; color:#555;">
            Please confirm your email address by clicking the button below.
          </p>

          <div style="text-align:center; margin:30px 0;">
            <a href="${verificationUrl}" 
               style="background:#4CAF50; color:white; padding:12px 25px; 
               text-decoration:none; border-radius:6px; font-size:16px;">
               Verify Email
            </a>
          </div>

          <p style="font-size:14px; color:#888;">
            If the button doesn't work, copy and paste this link into your browser:
          </p>

          <p style="font-size:14px; word-break:break-all;">
            ${url}
          </p>

          <p style="font-size:14px; color:#888;">
            If you didn't create this account, you can safely ignore this email.
          </p>
        </td>
      </tr>

      <tr>
        <td style="text-align:center; padding-top:20px; font-size:12px; color:#aaa;">
          © 2026 Prisma Blog
        </td>
      </tr>

    </table>

  </body>
  </html>`
  });

  console.log("Message sent:", info.messageId);
    },
  },
   socialProviders: {
        google: { 
          prompt: "select_account consent",
          accessType: "offline", 
          clientId: process.env.GOOGLE_CLIENT_ID as string, 
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
});