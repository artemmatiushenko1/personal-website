import nodemailer from 'nodemailer';

const { NODEMAILER_PASS, NODEMAILER_USER } = process.env;

export const transporter = nodemailer.createTransport({
  auth: {
    user: NODEMAILER_USER,
    pass: NODEMAILER_PASS,
  },
  service: 'gmail',
});
