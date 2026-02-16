import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class MessageHandlerService {
  private message: string | null = null;
  private static listenerAdded = false;

  constructor(
    private logger: LoggerService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      if (!MessageHandlerService.listenerAdded) {
        window.addEventListener('message', this.handlePostMessage.bind(this), false);
        MessageHandlerService.listenerAdded = true;
        this.logger.log('Listener de mensajes agregado correctamente.');
      }
    }
  }

  private handlePostMessage(event: MessageEvent): void {
    if (event.data) {
      this.message = event.data;
      this.logger.debug("Mensaje recibido: " + event.data);
    }
  }

  getMessage(): string | null {
    return this.message;
  }

  setMessage(message: string): void {
    this.message = message;
  }

  clearMessage(): void {
    this.message = null;
  }
}
