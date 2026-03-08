export interface EmailService {
  sendPasswordResetEmail(to: string, resetUrl: string): Promise<void>
}

class ConsoleEmailService implements EmailService {
  async sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
    console.log(`[EMAIL] Password reset for ${to}: ${resetUrl}`)
  }
}

export function getEmailService(): EmailService {
  return new ConsoleEmailService()
}
