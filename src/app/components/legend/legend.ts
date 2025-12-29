import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-legend',
  imports: [CommonModule, TranslateModule],
  template: `
    <div class="leyenda">
      <div class="leyenda-header" (click)="toggleLegend()">
        <strong>{{ 'LEGEND.TITLE' | translate }}</strong>
        <span class="leyenda-toggle">{{ isExpanded() ? '▼' : '▶' }}</span>
      </div>
      @if (isExpanded()) {
        <div class="leyenda-contenido">
          <div class="leyenda-item">
            <img src="https://maps.google.com/mapfiles/ms/icons/red-dot.png" alt="Gas Station">
            <span>{{ 'LEGEND.GAS_STATION' | translate }}</span>
          </div>
          <div class="leyenda-item">
            <img src="https://maps.google.com/mapfiles/ms/icons/blue-dot.png" alt="Charge Point">
            <span>{{ 'LEGEND.CHARGE_POINT' | translate }}</span>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .leyenda {
      margin-top: 10px;
      padding: 0;
      background: #f5f5f5;
      border-radius: 4px;
      font-size: 12px;
      overflow: hidden;
    }

    .leyenda-header {
      padding: 8px 10px;
      background: #e8e8e8;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      user-select: none;
    }

    .leyenda-header:hover {
      background: #ddd;
    }

    .leyenda-toggle {
      font-weight: bold;
      font-size: 14px;
    }

    .leyenda-contenido {
      padding: 10px;
    }

    .leyenda-item {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 5px;
    }

    .leyenda-item img {
      width: 20px;
      height: 20px;
    }
  `]
})
export class LegendComponent {
  isExpanded = signal(typeof window !== 'undefined' && window.innerWidth >= 768);

  toggleLegend() {
    this.isExpanded.update(v => !v);
  }
}
