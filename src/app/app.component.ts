import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { GasStation, ChargePoint, FilterState } from './models/models';
import { DataService } from './services/data.service';
import { MapComponent } from './components/map/map.component';
import { FiltersComponent } from './components/filters/filters.component';
import { LanguageSelectorComponent } from './components/language-selector/language-selector.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    TranslateModule,
    MapComponent,
    FiltersComponent,
    LanguageSelectorComponent
  ],
  template: `
    <div class="app-container">
      <app-language-selector 
        (languageChange)="changeLanguage($event)">
      </app-language-selector>

      <app-filters
        [gasStations]="gasStations()"
        [chargePoints]="chargePoints()"
        [filters]="filters()"
        (filtersChange)="onFiltersChange($event)">
      </app-filters>

      @if (loading()) {
        <div class="loading">
          {{ 'LOADING.DATA' | translate }}
        </div>
      }

      <app-map
        [gasStations]="filteredGasStations()"
        [chargePoints]="filteredChargePoints()"
        [showGasStations]="filters().showGasStations"
        [showChargePoints]="filters().showChargePoints">
      </app-map>
    </div>
  `,
  styles: [`
    .app-container {
      width: 100%;
      height: 100vh;
      position: relative;
    }

    .loading {
      position: absolute;
      top: 70px;
      left: 50%;
      transform: translateX(-50%);
      background: white;
      padding: 10px 20px;
      border-radius: 5px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      z-index: 1000;
    }
  `]
})
export class AppComponent implements OnInit {
  gasStations = signal<GasStation[]>([]);
  chargePoints = signal<ChargePoint[]>([]);
  
  filters = signal<FilterState>({
    showGasStations: true,
    showChargePoints: true,
    province: 'todas',
    municipality: 'todos',
    fuelType: 'todos',
    chargePower: 'todas'
  });
  
  loading = signal(true);

  filteredGasStations = computed(() => {
    const currentFilters = this.filters();
    const stations = this.gasStations();

    if (currentFilters.fuelType === 'ninguno') {
      return [];
    }

    return stations.filter(station => {
      let matches = true;
      
      if (currentFilters.province !== 'todas') {
        matches = matches && station.provincia === currentFilters.province;
      }
      
      if (currentFilters.municipality !== 'todos') {
        matches = matches && station.municipio === currentFilters.municipality;
      }
      
      if (currentFilters.fuelType !== 'todos') {
        if (currentFilters.fuelType === 'gasoleoA') {
          matches = matches && !!station.precioGasoleoA;
        } else if (currentFilters.fuelType === 'gasolina95') {
          matches = matches && !!station.precioGasolina95;
        } else if (currentFilters.fuelType === 'gasolina98') {
          matches = matches && !!station.precioGasolina98;
        }
      }
      
      return matches;
    });
  });

  filteredChargePoints = computed(() => {
    const currentFilters = this.filters();
    const points = this.chargePoints();

    return points.filter(point => {
      let matches = true;
      
      if (currentFilters.province !== 'todas') {
        matches = matches && this.isInProvince(point.town, currentFilters.province);
      }
      
      if (currentFilters.municipality !== 'todos') {
        matches = matches && point.town === currentFilters.municipality;
      }
      
      if (currentFilters.chargePower !== 'todas') {
        const hasFastCharge = point.connections.some(c => c.powerKW >= 50);
        if (currentFilters.chargePower === 'rapida') {
          matches = matches && hasFastCharge;
        } else {
          matches = matches && !hasFastCharge;
        }
      }
      
      return matches;
    });
  });

  constructor(
    private translate: TranslateService,
    private dataService: DataService
  ) {
    this.translate.addLangs(['es', 'eu', 'en']);
    const browserLang = this.translate.getBrowserLang();
    const defaultLang = ['es', 'eu', 'en'].includes(browserLang || '') ? browserLang : 'eu';
    this.translate.setDefaultLang(defaultLang || 'eu');
    this.translate.use(defaultLang || 'eu');
  }

  ngOnInit() {
    this.loadData();
  }

  async loadData() {
    try {
      this.loading.set(true);
      
      const [stations, points] = await Promise.all([
        this.dataService.loadGasStations(),
        this.dataService.loadChargePoints()
      ]);
      
      this.gasStations.set(stations);
      this.chargePoints.set(points);
      this.loading.set(false);
    } catch (error) {
      console.error('Error loading data:', error);
      this.loading.set(false);
    }
  }

  onFiltersChange(newFilters: FilterState) {
    this.filters.set(newFilters);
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

  changeLanguage(lang: string) {
    this.translate.use(lang);
  }
}