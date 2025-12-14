import nodemailer from 'nodemailer';
import { DisasterAlert } from '../types/bmkg.types';

export class NotificationService {
  private transporter: nodemailer.Transporter | null = null;

  constructor() {
    this.initializeTransporter();
  }

  private initializeTransporter() {
    const emailHost = process.env.EMAIL_HOST;
    const emailPort = process.env.EMAIL_PORT;
    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_PASSWORD;

    if (!emailHost || !emailUser || !emailPassword) {
      console.warn('Email configuration not complete. Notifications will be disabled.');
      return;
    }

    try {
      this.transporter = nodemailer.createTransport({
        host: emailHost,
        port: parseInt(emailPort || '587'),
        secure: false,
        auth: {
          user: emailUser,
          pass: emailPassword
        }
      });
      console.log('Email transporter initialized successfully');
    } catch (error) {
      console.error('Error initializing email transporter:', error);
    }
  }

  async sendDisasterAlert(alert: DisasterAlert, recipients: string[]) {
    if (!this.transporter) {
      console.log('Email transporter not available. Alert not sent.');
      return false;
    }

    if (!recipients || recipients.length === 0) {
      console.log('No recipients specified. Alert not sent.');
      return false;
    }

    const { info } = alert;
    const severityColor = this.getSeverityColor(info.severity);
    const urgencyText = this.getUrgencyText(info.urgency);

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: ${severityColor}; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-top: none; }
          .footer { background-color: #333; color: white; padding: 15px; text-align: center; border-radius: 0 0 5px 5px; font-size: 12px; }
          .info-row { margin: 10px 0; }
          .label { font-weight: bold; color: #555; }
          .badge { display: inline-block; padding: 5px 10px; border-radius: 3px; font-size: 12px; font-weight: bold; margin: 5px 5px 5px 0; }
          .severity { background-color: ${severityColor}; color: white; }
          .urgency { background-color: #ff9800; color: white; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>⚠️ PERINGATAN DINI CUACA BMKG</h2>
            <h3>${info.headline}</h3>
          </div>
          <div class="content">
            <div class="info-row">
              <span class="badge severity">Tingkat: ${info.severity}</span>
              <span class="badge urgency">Urgensi: ${urgencyText}</span>
            </div>
            
            <div class="info-row">
              <span class="label">Jenis Kejadian:</span> ${info.event}
            </div>
            
            <div class="info-row">
              <span class="label">Wilayah:</span> ${info.area.areaDesc}
            </div>
            
            <div class="info-row">
              <span class="label">Berlaku:</span> ${new Date(info.effective).toLocaleString('id-ID')}
            </div>
            
            <div class="info-row">
              <span class="label">Berakhir:</span> ${new Date(info.expires).toLocaleString('id-ID')}
            </div>
            
            <div class="info-row">
              <span class="label">Deskripsi:</span>
              <p>${info.description}</p>
            </div>
            
            ${info.instruction ? `
            <div class="info-row">
              <span class="label">Instruksi:</span>
              <p>${info.instruction}</p>
            </div>
            ` : ''}
            
            <div class="info-row">
              <span class="label">Sumber:</span> ${info.senderName}
            </div>
          </div>
          <div class="footer">
            <p>Sistem Informasi Cuaca & Peringatan Bencana BMKG</p>
            <p>Data dari: Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)</p>
            <p>Dikirim: ${new Date().toLocaleString('id-ID')}</p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      const info = await this.transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: recipients.join(', '),
        subject: `⚠️ PERINGATAN BMKG: ${alert.info.headline}`,
        html: htmlContent
      });

      console.log('Alert email sent successfully:', info.messageId);
      return true;
    } catch (error) {
      console.error('Error sending alert email:', error);
      return false;
    }
  }

  private getSeverityColor(severity: string): string {
    const severityMap: { [key: string]: string } = {
      'Extreme': '#d32f2f',
      'Severe': '#f57c00',
      'Moderate': '#fbc02d',
      'Minor': '#388e3c',
      'Unknown': '#757575'
    };
    return severityMap[severity] || severityMap['Unknown'];
  }

  private getUrgencyText(urgency: string): string {
    const urgencyMap: { [key: string]: string } = {
      'Immediate': 'Segera',
      'Expected': 'Diharapkan',
      'Future': 'Masa Depan',
      'Past': 'Masa Lalu',
      'Unknown': 'Tidak Diketahui'
    };
    return urgencyMap[urgency] || urgency;
  }

  async testConnection(): Promise<boolean> {
    if (!this.transporter) {
      return false;
    }

    try {
      await this.transporter.verify();
      console.log('Email server connection verified');
      return true;
    } catch (error) {
      console.error('Email server connection failed:', error);
      return false;
    }
  }
}

export default new NotificationService();
