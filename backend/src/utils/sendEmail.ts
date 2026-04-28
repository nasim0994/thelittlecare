import nodemailer from 'nodemailer';
import { SMTPConfig } from '../modules/smtpConfig/smtpConfigModel';

export const sendEmail = async (data: {
  to?: string | string[];
  subject: string;
  body: string;
}) => {
  const emailConfig = await SMTPConfig.findOne();

  if (emailConfig?.user && emailConfig?.pass) {
    const transporter = nodemailer.createTransport({
      host: emailConfig?.host || 'smtp.gmail.com',
      port: emailConfig?.port || 587,
      secure: emailConfig?.port === 465,
      auth: {
        user: emailConfig?.user,
        pass: emailConfig?.pass,
      },
    });

    await transporter.sendMail({
      from: emailConfig?.user,
      to: Array.isArray(data.to)
        ? data.to.join(',')
        : data.to || emailConfig?.user,
      subject: data.subject,
      text: '',
      html: data.body,
    });

    // eslint-disable-next-line no-console
    console.log('mail send success');
  } else {
    // eslint-disable-next-line no-console
    console.log('SMTP configuration is missing. Email not sent.');
  }
};
