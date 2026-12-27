import { transporter } from 'src/config/nodemailder';

const { NODEMAILER_USER } = process.env;

export const POST = async (request) => {
  // Disabled while the /contact page is hidden
  return Response.json({ sent: false }, { status: 404 });

  try {
    const { subject, email, message, fullName } = await request.json();

    await transporter.sendMail({
      from: email,
      to: NODEMAILER_USER,
      subject,
      text: `From ${email} ${fullName} \n ${message}`,
    });

    return Response.json({ sent: true });
  } catch {
    return Response.json({ sent: false }, { status: 400 });
  }
};
