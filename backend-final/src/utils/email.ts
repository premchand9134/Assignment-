// // import nodemailer from "nodemailer";

// // console.log("📧 Email config:", {
// //   EMAIL_USER: process.env.EMAIL_USER,
// //   EMAIL_PASS: process.env.EMAIL_PASS ? "********" : undefined,
// //   EMAIL_FROM: process.env.EMAIL_FROM
// // });

// // // const transporter = nodemailer.createTransport({
// // //   service: "gmail",
// // //   auth: {
// // //     user: process.env.EMAIL_USER,
// // //     pass: process.env.EMAIL_PASS,
// // //   },
// // // });

// // const transporter = nodemailer.createTransport({
// //   host: process.env.SMTP_HOST || "smtp.gmail.com",
// //   port: Number(process.env.SMTP_PORT) || 587,
// //   auth: {
// //     user: process.env.SMTP_USER || process.env.EMAIL_USER,
// //     pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
// //   },
// // });

// // export async function sendEmail(to: string, subject: string, html: string) {
// //   try {
// //     const info = await transporter.sendMail({
// //       from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
// //       to,
// //       subject,
// //       html,
// //     });
// //     console.log("✅ Email sent:", info.messageId);
// //   } catch (err) {
// //     console.error("❌ Failed to send email:", err);
// //     throw err;
// //   }
// // }


// import nodemailer from "nodemailer";

// console.log("📧 Email config:", {
//   SMTP_USER: process.env.SMTP_USER,
//   SMTP_PASS: process.env.SMTP_PASS ? "********" : undefined,
//   SMTP_FROM: process.env.SMTP_FROM,
//   EMAIL_USER: process.env.EMAIL_USER,
//   EMAIL_PASS: process.env.EMAIL_PASS ? "********" : undefined,
//   EMAIL_FROM: process.env.EMAIL_FROM,
// });

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST || "smtp.gmail.com",
//   port: Number(process.env.SMTP_PORT) || 587,
//   secure: false, // use TLS
//   auth: {
//     user: process.env.SMTP_USER || process.env.EMAIL_USER,
//     pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
//   },
// });

// export async function sendEmail(to: string, subject: string, html: string) {
//   try {
//     const info = await transporter.sendMail({
//       from:
//         process.env.SMTP_FROM ||
//         process.env.EMAIL_FROM ||
//         process.env.SMTP_USER ||
//         process.env.EMAIL_USER,
//       to,
//       subject,
//       html,
//     });
//     console.log("✅ Email sent:", info.messageId);
//   } catch (err) {
//     console.error("❌ Failed to send email:", err);
//     throw err;
//   }
// }

import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";

console.log("📧 Email config:", {
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASS: process.env.EMAIL_PASS ? "********" : undefined,
  EMAIL_FROM: process.env.EMAIL_FROM,
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to,
      subject,
      html,
    });
    console.log("✅ Email sent:", info.messageId);
  } catch (err) {
    console.error("❌ Failed to send email:", err);
    throw err;
  }
}

