import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as CryptoJS from 'crypto-js';
import { LoggerService } from '../../services/logger.service';

@Component({
  selector: 'app-encryption',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './encryption.component.html',
  styleUrls: ['./encryption.component.css']
})
export class EncryptionComponent {
  plainText: string = '';
  encryptedText: string = '';
  decryptedText: string = '';
  keyInput: string = '';
  ivInput: string = '';
  isPassword: boolean = true;

  constructor(
    private logger: LoggerService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.generateKeyCrypt();
      this.generateIvCrypt();
    }
  }

  togglePassword(): void {
    this.logger.debug('Botón clickeado');
    this.isPassword = !this.isPassword;
  }

  private generateRandomString(length: number): string {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const array = new Uint8Array(length);

    if (isPlatformBrowser(this.platformId)) {
      (window as any).crypto.getRandomValues(array);
      for (let i = 0; i < length; i++) {
        result += charset.charAt(array[i] % charset.length);
      }
    } else {
      this.logger.error('window is not defined');
      return '';
    }

    return result;
  }

  public generateKeyCrypt() {
    try {
      this.keyInput = this.generateRandomString(32);
    } catch (error) {
      this.logger.error('Error generando Clave y Llave IV: ' + error);
    }
  }

  public generateIvCrypt() {
    try {
      this.ivInput = this.generateRandomString(16);
    } catch (error) {
      this.logger.error('Error generando Clave y Llave IV: ' + error);
    }
  }

  encrypt() {
    try {
      this.encryptedText = '';
      if (this.keyInput.length !== 32 || this.ivInput.length !== 16) {
        this.encryptedText = 'La clave debe tener 32 bytes y la llave IV debe tener 16 bytes.';
      } else {
        const key = CryptoJS.enc.Utf8.parse(this.keyInput);
        const iv = CryptoJS.enc.Utf8.parse(this.ivInput);

        const encrypted = CryptoJS.AES.encrypt(this.plainText, key, {
          iv: iv,
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        });

        this.encryptedText = encrypted.toString();
      }
    } catch (error) {
      this.encryptedText = `Error encriptando: ${error}`;
      this.logger.error('Error encriptando: ' + error);
    }
  }

  decrypt() {
    try {
      this.decryptedText = '';
      if (this.keyInput.length !== 32 || this.ivInput.length !== 16) {
        this.decryptedText = 'La clave debe tener 32 bytes y la llave IV debe tener 16 bytes.';
      } else {
        const key = CryptoJS.enc.Utf8.parse(this.keyInput);
        const iv = CryptoJS.enc.Utf8.parse(this.ivInput);

        const decrypted = CryptoJS.AES.decrypt(this.encryptedText, key, {
          iv: iv,
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        });

        if (decrypted && decrypted.sigBytes > 0) {
          this.decryptedText = CryptoJS.enc.Utf8.stringify(decrypted);
        } else {
          this.decryptedText = 'Desencriptar fallido.';
          this.logger.error('Desencriptar fallido.');
        }
      }
    } catch (error) {
      this.decryptedText = 'Error durante desencriptado.';
      this.logger.error('Error desencriptando: ' + error);
    }
  }

  copyToClipboard(text: string) {
    if (isPlatformBrowser(this.platformId)) {
      navigator.clipboard.writeText(text).then(() => {
        this.logger.debug('Text copied to clipboard');
      }).catch(err => {
        this.logger.error('Error copying text: ' + err);
      });
    }
  }

  selectAllText(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    inputElement.select();
  }
}
