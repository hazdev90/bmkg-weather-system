import cron from 'node-cron';
import bmkgService from './bmkgService';
import notificationService from './notificationService';
import { DisasterAlert } from '../types/bmkg.types';
import fs from 'fs';
import path from 'path';

export class SchedulerService {
  private sentAlerts: Set<string> = new Set();
  private alertsFilePath: string;
  private cronJob: cron.ScheduledTask | null = null;

  constructor() {
    this.alertsFilePath = path.join(__dirname, '../../data/sent-alerts.json');
    this.loadSentAlerts();
  }

  private loadSentAlerts() {
    try {
      const dataDir = path.dirname(this.alertsFilePath);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      if (fs.existsSync(this.alertsFilePath)) {
        const data = fs.readFileSync(this.alertsFilePath, 'utf-8');
        const alerts = JSON.parse(data);
        this.sentAlerts = new Set(alerts);
        console.log(`Loaded ${this.sentAlerts.size} previously sent alerts`);
      }
    } catch (error) {
      console.error('Error loading sent alerts:', error);
    }
  }

  private saveSentAlerts() {
    try {
      const data = JSON.stringify(Array.from(this.sentAlerts), null, 2);
      fs.writeFileSync(this.alertsFilePath, data, 'utf-8');
    } catch (error) {
      console.error('Error saving sent alerts:', error);
    }
  }

  async checkForNewAlerts() {
    console.log(`[${new Date().toISOString()}] Checking for new disaster alerts...`);

    try {
      const alerts = await bmkgService.getDisasterAlerts('id');
      
      if (alerts.length === 0) {
        console.log('No active alerts found');
        return;
      }

      console.log(`Found ${alerts.length} active alerts`);

      const newAlerts = alerts.filter(alert => !this.sentAlerts.has(alert.identifier));

      if (newAlerts.length === 0) {
        console.log('No new alerts to send');
        return;
      }

      console.log(`Found ${newAlerts.length} new alerts to send`);

      const recipients = this.getRecipients();
      if (recipients.length === 0) {
        console.log('No recipients configured. Skipping notifications.');
        return;
      }

      for (const alert of newAlerts) {
        const sent = await notificationService.sendDisasterAlert(alert, recipients);
        if (sent) {
          this.sentAlerts.add(alert.identifier);
          console.log(`Alert sent: ${alert.info.headline}`);
        }
      }

      this.saveSentAlerts();
      this.cleanupOldAlerts();

    } catch (error) {
      console.error('Error checking for new alerts:', error);
    }
  }

  private getRecipients(): string[] {
    const emailsEnv = process.env.ALERT_EMAILS || '';
    return emailsEnv.split(',').map(email => email.trim()).filter(email => email.length > 0);
  }

  private cleanupOldAlerts() {
    if (this.sentAlerts.size > 1000) {
      const alertsArray = Array.from(this.sentAlerts);
      this.sentAlerts = new Set(alertsArray.slice(-500));
      this.saveSentAlerts();
      console.log('Cleaned up old alerts from history');
    }
  }

  startScheduler() {
    const intervalMinutes = parseInt(process.env.CHECK_INTERVAL_MINUTES || '15');
    
    this.cronJob = cron.schedule(`*/${intervalMinutes} * * * *`, () => {
      this.checkForNewAlerts();
    });

    console.log(`Scheduler started. Checking for alerts every ${intervalMinutes} minutes.`);
    
    this.checkForNewAlerts();
  }

  stopScheduler() {
    if (this.cronJob) {
      this.cronJob.stop();
      console.log('Scheduler stopped');
    }
  }

  async manualCheck() {
    console.log('Manual alert check triggered');
    await this.checkForNewAlerts();
  }
}

export default new SchedulerService();
