import { Component, OnInit } from '@angular/core';
import { EncryptionComponent } from './components/encryption/encryption.component';
import { MessageHandlerService } from './services/message-handler.service';
import { LoggerService } from './services/logger.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EncryptionComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Security.Web.App.DataEncryption';
  isMessage = false;

  constructor(private logger: LoggerService, private messageHandlerService: MessageHandlerService) { }

  ngOnInit(): void {
    this.logger.debug('MessageHandlerService initialized');

    this.isMessage = this.messageHandlerService.getMessage() !== null;

    if (!this.isMessage) {
      this.logger.debug('No message received');
    } else {
      this.logger.debug('message received: ${this.messageHandlerService.getMessage()}');
    }
  }
}
