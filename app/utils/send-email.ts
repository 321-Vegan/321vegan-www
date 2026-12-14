import { ReactElement } from "react";
import { render } from "@react-email/components";
import nodemailer from "nodemailer";
import EmailTemplate from "@/app/ui/contact/EmailTemplate";
import type { ContactFormData } from "@/types/definitions";

function createTransport() {
  const auth = {
    user: process.env.SMTP_SERVER_USERNAME,
    pass: process.env.SMTP_SERVER_PASSWORD,
  };
  if (process.env.SMTP_SERVER_SERVICE)
    return nodemailer.createTransport({
      service: process.env.SMTP_SERVER_SERVICE,
      auth,
    });
  return nodemailer.createTransport({
    host: process.env.SMTP_SERVER_HOST,
    port: parseInt(process.env.SMTP_SERVER_PORT ?? "", 10) || undefined,
    secure: process.env.SMTP_SERVER_SECURE === "true",
    auth,
  });
}

// Not exposed as an API route: the captcha must be checked before calling it
export async function sendEmail(data: ContactFormData) {
  const { first_name, last_name, email, subject, message } = data;

  await createTransport().sendMail({
    from: `"321 Vegan" <${process.env.SMTP_SERVER_USERNAME}>`,
    to: process.env.WEBSITE_MAIL_RECIEVER,
    subject: `[321 Vegan WWW] Nouveau message de ${first_name} ${last_name} (${email})`,
    text: `Message de ${first_name} ${last_name}, Email : ${email}Sujet: ${subject}, Message: ${message}`,
    html: await render(
      EmailTemplate({
        first_name,
        last_name,
        email,
        subject,
        message,
      }) as ReactElement,
    ),
  });
}
