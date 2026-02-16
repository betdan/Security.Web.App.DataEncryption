import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  error(message: string): void {
    if (this.shouldLog(1)) {
      console.error(`${this.getTimestamp()}[${environment.projectName}][❌ ERROR]: ${message}`);
    }
  }

  warn(message: string): void {
    if (this.shouldLog(2)) {
      console.warn(`${this.getTimestamp()}[${environment.projectName}][⚠️ WARN]: ${message}`);
    }
  }

  log(message: string): void {
    if (this.shouldLog(3)) {
      console.log(`${this.getTimestamp()}[${environment.projectName}][🔍 LOG]: ${message}`);
    }
  }

  info(message: string): void {
    if (this.shouldLog(3)) {
      console.info(`${this.getTimestamp()}[${environment.projectName}][🔍 INFO]: ${message}`);
    }
  }

  debug(message: string): void {
    if (this.shouldLog(4)) {
      console.trace(`${this.getTimestamp()}[${environment.projectName}][🐛 DEBUG]: ${message}`);
    }
  }

  private shouldLog(level: number): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const clientDebug = sessionStorage.getItem('clientDebug');
      if (clientDebug === 'true') return true;
    }

    const loggerLevel = environment.logger.level;
    return level <= loggerLevel;
  }

  private getTimestamp(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `[${month}/${day}/${year} ${hours}:${minutes}:${seconds}]`;
}
}
