import { Component, EventEmitter, Output } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-language-selector',
  template: `
    <div class="language-selector">
      <button 
        *ngFor="let lang of languages"
        [class.active]="currentLang === lang.code"
        (click)="changeLang(lang.code)"
        [title]="lang.name">
        {{ lang.flag }} {{ lang.code.toUpperCase() }}
      </button>
    </div>
  `,
  styles: [`
    .language-selector {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 1001;
      display: flex;
      gap: 5px;
      background: white;
      padding: 8px;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    }
    
    button {
      padding: 8px 12px;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    
    button:hover {
      background: #f0f0f0;
    }
    
    button.active {
      background: #4CAF50;
      color: white;
      border-color: #4CAF50;
    }
  `]
})
export class LanguageSelectorComponent {
  @Output() languageChange = new EventEmitter<string>();
  
  currentLang: string;
  
  languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'eu', name: 'Euskera', flag: '🏴' },
    { code: 'en', name: 'English', flag: '🇬🇧' }
  ];

  constructor(private translate: TranslateService) {
    this.currentLang = this.translate.currentLang || 'eu';
  }

  changeLang(lang: string) {
    this.currentLang = lang;
    this.languageChange.emit(lang);
  }
}