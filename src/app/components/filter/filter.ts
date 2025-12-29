import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { GasStation, ChargePoint, FilterState } from '../../models/models';
import { LegendComponent } from '../legend/legend.component';

@Component({
  selector: 'app-filters',
  imports: [CommonModule, FormsModule, TranslateModule, LegendComponent],
  template: `
    <div id="filtros">
      <h3>{{ 'FILTERS.TITLE' | translate }}</h3>
      
      <div class="checkbox-group">
        <div class="checkbox-item">
          <input 
            type="checkbox" 
            id="showGasStations"
            [(ngModel)]="localFilters.showGasStations"
            (change)="emitFilters()">
          <label for="showGasStations">{{ 'FILTERS.GAS_STATIONS' | translate }}</label>
        </div>
        <div class="checkbox-item">
          <input 
            type="checkbox" 
            id="showChargePoints"
            [(ngModel)]="localFilters.showChargePoints"
            (change)="emitFilters()">
          <label for="showChargePoints">{{ 'FILTERS.CHARGE_POINTS' | translate }}</label>
        </div>
      </div>

      <div class="filtro-row">
        <div class="filtro-item">
          <label for="province">{{ 'FILTERS.PROVINCE' | translate }}</label>
          <select 
            id="province"
            [(ngModel)]="localFilters.province"
            (change)="onProvinceChange()">
            <option value="todas">{{ 'FILTERS.ALL' | translate }}</option>
            <option value="ARABA/ÁLAVA">{{ 'PROVINCES.ALAVA' | translate }}</option>
            <option value="BIZKAIA">{{ 'PROVINCES.BIZKAIA' | translate }}</option>
            <option value="GIPUZKOA">{{ 'PROVINCES.GIPUZKOA' | translate }}</option>
          </select>
        </div>

        <div class="filtro-item">
          <label for="municipality">{{ 'FILTERS.MUNICIPALITY' | translate }}</label>
          <select 
            id="municipality"
            [(ngModel)]="localFilters.municipality"
            (change)="emitFilters()"
            [disabled]="localFilters.province === 'todas'">
            <option value="todos">
              {{ localFilters.province === 'todas' ? 
                 ('FILTERS.SELECT_PROVINCE' | translate) : 
                 ('FILTERS.ALL_MASCULINE' | translate) }}
            </option>
            @for (municipality of municipalities(); track municipality) {
              <option [value]="municipality">{{ municipality }}</option>
            }
          </select>
        </div>
      </div>

      <div class="filtro-row">
        <div class="filtro-item">
          <label for="fuelType">{{ 'FILTERS.FUEL_TYPE' | translate }}</label>
          <select 
            id="fuelType"
            [(ngModel)]="localFilters.fuelType"
            (change)="emitFilters()">
            <option value="todos">{{ 'FILTERS.ALL_MASCULINE' | translate }}</option>
            <option value="gasoleoA">{{ 'FILTERS.DIESEL_A' | translate }}</option>
            <option value="gasolina95">{{ 'FILTERS.GASOLINE_95' | translate }}</option>
            <option value="gasolina98">{{ 'FILTERS.GASOLINE_98' | translate }}</option>
            <option value="ninguno">{{ 'FILTERS.NONE' | translate }}</option>
          </select>
        </div>

        <div class="filtro-item">
          <label for="chargePower">{{ 'FILTERS.CHARGE_POWER' | translate }}</label>
          <select 
            id="chargePower"
            [(ngModel)]="localFilters.chargePower"
            (change)="emitFilters()">
            <option value="todas">{{ 'FILTERS.ALL' | translate }}</option>
            <option value="rapida">{{ 'FILTERS.FAST' | translate }}</option>
            <option value="lenta">{{ 'FILTERS.SLOW' | translate }}</option>
          </select>
        </div>
      </div>

      <app-legend></app-legend>

      <div id="contador" [class.sin-resultados]="shouldShowWarning()">
        {{ getCounterText() }}
      </div>
    </div>
  `,
  styles: [`
    #filtros {
      position: absolute;
      top: 10px;
      left: 10px;
      background: white;
      padding: 15px;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      z-index: 1000;
      max-width: 550px;
    }

    h3 {
      margin: 0 0 10px 0;
      font-size: 16px;
      color: #333;
    }

    .filtro-row {
      display: flex;
      gap: 10px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }

    .filtro-item {
      flex: 1;
      min-width: 120px;
    }

    .filtro-item label {
      display: block;
      font-size: 12px;
      color: #666;
      margin-bottom: 3px;
    }

    .filtro-item select {
      width: 100%;
      padding: 5px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 13px;
    }

    .filtro-item select:disabled {
      background-color: #f5f5f5;
      color: #999;
      cursor: not-allowed;
    }

    .checkbox-group {
      display: flex;
      gap: 15px;
      margin-bottom: 10px;
    }

    .checkbox-item {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .checkbox-item input[type="checkbox"] {
      width: 18px;
      height: 18px;
      cursor: pointer;
    }

    .checkbox-item label {
      cursor: pointer;
      font-size: 13px;
    }

    #contador {
      font-size: 12px;
      color: #666;
      margin-top: 10px;
      text-align: center;
      padding: 8px;
      background: #f0f0f0;
      border-radius: 4px;
    }

    #contador.sin-resultados {
      background: #fff3cd;
      color: #856404;
      border: 1px solid #ffc107;
      font-weight: bold;
    }

    @media (max-width: 768px) {
      #filtros {
        max-width: 90%;
        font-size: 12px;
      }
    }
  `]
})
export class FiltersComponent {
  @Input() gasStations: GasStation[] = [];
  @Input() chargePoints: ChargePoint[] = [];
  @Input() filters!: FilterState;
  @Output() filtersChange = new EventEmitter<FilterState>();

  localFilters: FilterState = {
    showGasStations: true,
    showChargePoints: true,
    province: 'todas',
    municipality: 'todos',
    fuelType: 'todos',
    chargePower: 'todas'
  };

  municipalities = computed(() => {
    if (this.localFilters.province === 'todas') {
      return [];
    }

    const gasStationMunicipalities = this.gasStations
      .filter(s => s.provincia === this.localFilters.province)
      .map(s => s.municipio);

    const chargePointMunicipalities = this.chargePoints
      .filter(c => this.isInProvince(c.town, this.localFilters.province))
      .map(c => c.town);

    const allMunicipalities = [...gasStationMunicipalities, ...chargePointMunicipalities];
    return [...new Set(allMunicipalities)].sort();
  });

  ngOnInit() {
    this.localFilters = { ...this.filters };
  }

  ngOnChanges() {
    if (this.filters) {
      this.localFilters = { ...this.filters };
    }
  }

  onProvinceChange() {
    this.localFilters.municipality = 'todos';
    this.emitFilters();
  }

  emitFilters() {
    this.filtersChange.emit({ ...this.localFilters });
  }

  private isInProvince(town: string, province: string): boolean {
    const bizkaiamunicipios = ['Bilbao', 'Getxo', 'Barakaldo'];
    const gipuzkoaMunicipios = ['Donostia-San Sebastián', 'San Sebastián'];
    const alavaMunicipios = ['Vitoria-Gasteiz'];
    
    if (province === 'BIZKAIA') {
      return bizkaiamunicipios.some(m => town.includes(m));
    } else if (province === 'GIPUZKOA') {
      return gipuzkoaMunicipios.some(m => town.includes(m));
    } else if (province === 'ARABA/ÁLAVA') {
      return alavaMunicipios.some(m => town.includes(m));
    }
    
    return false;
  }

  shouldShowWarning(): boolean {
    return (!this.localFilters.showGasStations && !this.localFilters.showChargePoints);
  }

  getCounterText(): string {
    // Este método será implementado con traducciones
    return 'Counter text';
  }
}