import nodeMailer from "nodemailer";

export default async function sendEmail(req, res) {
  const transporter = nodeMailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // false for STARTTLS
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    auth: {
      user: process.env.NEXT_PUBLIC_PORTFOLIO_GMAIL_ADDRESS,
      pass: process.env.NEXT_PUBLIC_PORTFOLIO_GMAIL_PASSWORD,
    },
  });

  try {
    let response = "";
    response = await transporter.sendMail({
      to: process.env.NEXT_PUBLIC_PORTFOLIO_GMAIL_ADDRESS,
      from: process.env.NEXT_PUBLIC_PORTFOLIO_GMAIL_ADDRESS, // Use the email address or domain you verified above
      subject: req.body.subject,
      text: `I am ${req.body.fullName}. The reason for contacting you is this: ${req.body.message}. This is my email right here: ${req.body.email}. I contacted you through your portfolio`,
    });
    return res.status(200).json({ response });
  } catch (error) {
    console.error(error);

    if (error) {
      return res.status(500).json({ error });
    }
  }
}
