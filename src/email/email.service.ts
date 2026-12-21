import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  async sendEmailAsync(toEmail: string, subject: string, htmlMessage: string): Promise<void> {
    try {
      const smtpHost = process.env.SMTP_HOST || 'smtp.example.com';
      const smtpPort = Number(process.env.SMTP_PORT || 587);
      const smtpUser = process.env.SMTP_USER || 'user@example.com';
      const smtpPass = process.env.SMTP_PASS || 'password';

      // Create transporter (ready for real SMTP when configured)
      nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      this.logger.log(`Mock Email sent to ${toEmail}: ${subject}`);
    } catch (ex: any) {
      this.logger.error(`Failed to send email to ${toEmail}: ${ex?.message}`);
    }
  }
}
