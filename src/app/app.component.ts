import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { GasStation, ChargePoint, FilterState } from './models/models';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'gasolineras-euskadi';
  
  gasStations: GasStation[] = [];
  chargePoints: ChargePoint[] = [];
  filteredGasStations: GasStation[] = [];
  filteredChargePoints: ChargePoint[] = [];
  
  filters: FilterState = {
    showGasStations: true,
    showChargePoints: true,
    province: 'todas',
    municipality: 'todos',
    fuelType: 'todos',
    chargePower: 'todas'
  };
  
  loading = true;

  constructor(
    private translate: TranslateService,
    private dataService: DataService
  ) {
    // Configurar idiomas disponibles
    this.translate.addLangs(['es', 'eu', 'en']);
    
    // Establecer idioma por defecto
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
      this.loading = true;
      
      // Cargar gasolineras
      this.gasStations = await this.dataService.loadGasStations();
      
      // Cargar puntos de recarga
      this.chargePoints = await this.dataService.loadChargePoints();
      
      this.loading = false;
      this.applyFilters();
    } catch (error) {
      console.error('Error loading data:', error);
      this.loading = false;
    }
  }

  onFiltersChange(filters: FilterState) {
    this.filters = filters;
    this.applyFilters();
  }

  applyFilters() {
    // Filtrar gasolineras
    if (this.filters.fuelType === 'ninguno') {
      this.filteredGasStations = [];
    } else {
      this.filteredGasStations = this.gasStations.filter(station => {
        let matches = true;
        
        // Filtrar por provincia
        if (this.filters.province !== 'todas') {
          matches = matches && station.provincia === this.filters.province;
        }
        
        // Filtrar por municipio
        if (this.filters.municipality !== 'todos') {
          matches = matches && station.municipio === this.filters.municipality;
        }
        
        // Filtrar por tipo de combustible
        if (this.filters.fuelType !== 'todos') {
          if (this.filters.fuelType === 'gasoleoA') {
            matches = matches && !!station.precioGasoleoA;
          } else if (this.filters.fuelType === 'gasolina95') {
            matches = matches && !!station.precioGasolina95;
          } else if (this.filters.fuelType === 'gasolina98') {
            matches = matches && !!station.precioGasolina98;
          }
        }
        
        return matches;
      });
    }
    
    // Filtrar puntos de recarga
    this.filteredChargePoints = this.chargePoints.filter(point => {
      let matches = true;
      
      // Filtrar por provincia (basado en municipio conocido)
      if (this.filters.province !== 'todas') {
        matches = matches && this.isInProvince(point.town, this.filters.province);
      }
      
      // Filtrar por municipio
      if (this.filters.municipality !== 'todos') {
        matches = matches && point.town === this.filters.municipality;
      }
      
      // Filtrar por potencia
      if (this.filters.chargePower !== 'todas') {
        const hasFastCharge = point.connections.some(c => c.powerKW >= 50);
        if (this.filters.chargePower === 'rapida') {
          matches = matches && hasFastCharge;
        } else {
          matches = matches && !hasFastCharge;
        }
      }
      
      return matches;
    });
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