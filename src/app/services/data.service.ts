import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GasStation, ChargePoint } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  
  private readonly GAS_STATIONS_URLS = [
    'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/01', // Álava
    'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/48', // Bizkaia
    'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/20'  // Gipuzkoa
  ];
  
  private readonly CHARGE_POINTS_URLS = [
    'https://api.openchargemap.io/v3/poi/?output=json&countrycode=ES&latitude=43.3&longitude=-2.9&distance=80&maxresults=200',
    'https://api.openchargemap.io/v3/poi/?output=json&countrycode=ES&latitude=43.0&longitude=-2.5&distance=80&maxresults=200',
    'https://api.openchargemap.io/v3/poi/?output=json&countrycode=ES&latitude=42.8&longitude=-2.7&distance=80&maxresults=200'
  ];

  constructor(private http: HttpClient) {}

  async loadGasStations(): Promise<GasStation[]> {
    const allStations: GasStation[] = [];
    
    for (const url of this.GAS_STATIONS_URLS) {
      try {
        const response: any = await firstValueFrom(this.http.get(url));
        
        if (response.ListaEESSPrecio) {
          const stations = response.ListaEESSPrecio.map((station: any) => ({
            rotulo: station['Rótulo'] || '',
            direccion: station['Dirección'] || '',
            municipio: station.Municipio || '',
            provincia: station.Provincia || '',
            latitud: parseFloat(station.Latitud.replace(',', '.')),
            longitud: parseFloat(station['Longitud (WGS84)'].replace(',', '.')),
            horario: station.Horario || '',
            precioGasoleoA: station['Precio Gasoleo A'] || '',
            precioGasolina95: station['Precio Gasolina 95 E5'] || '',
            precioGasolina98: station['Precio Gasolina 98 E5'] || '',
            fecha: station.Fecha || ''
          }));
          
          allStations.push(...stations);
        }
      } catch (error) {
        console.error('Error loading gas stations from', url, error);
      }
    }
    
    return allStations;
  }

  async loadChargePoints(): Promise<ChargePoint[]> {
    // Cargar puntos estáticos primero
    const staticPoints = this.getStaticChargePoints();
    const dynamicPoints: ChargePoint[] = [];
    const seenIds = new Set<number>();
    
    // Agregar IDs de puntos estáticos (no tienen ID)
    staticPoints.forEach(p => seenIds.add(0));
    
    // Cargar puntos dinámicos de Open Charge Map
    for (const url of this.CHARGE_POINTS_URLS) {
      try {
        const response: any[] = await firstValueFrom(this.http.get<any[]>(url));
        
        if (response && Array.isArray(response)) {
          const points = response
            .filter(point => point.AddressInfo && !seenIds.has(point.ID))
            .map(point => {
              seenIds.add(point.ID);
              return {
                id: point.ID,
                title: point.AddressInfo.Title || 'Charging point',
                latitude: point.AddressInfo.Latitude,
                longitude: point.AddressInfo.Longitude,
                town: point.AddressInfo.Town || '',
                addressLine: point.AddressInfo.AddressLine1 || '',
                operator: point.OperatorInfo?.Title || 'Unknown',
                usageType: point.UsageType?.Title || 'N/A',
                connections: (point.Connections || []).map((conn: any) => ({
                  type: conn.ConnectionType?.Title || 'Unknown',
                  powerKW: conn.PowerKW || 0
                }))
              };
            });
          
          dynamicPoints.push(...points);
        }
      } catch (error) {
        console.warn('Error loading charge points from', url, error);
      }
    }
    
    return [...staticPoints, ...dynamicPoints];
  }

  private getStaticChargePoints(): ChargePoint[] {
    return [
      {
        title: "Ibil - Bilbao Centro",
        latitude: 43.2630,
        longitude: -2.9350,
        town: "Bilbao",
        addressLine: "Plaza Circular",
        operator: "Ibil",
        usageType: "Público",
        connections: [{ type: "Type 2", powerKW: 50 }]
      },
      {
        title: "Ibil - San Sebastián Centro",
        latitude: 43.3183,
        longitude: -1.9812,
        town: "Donostia-San Sebastián",
        addressLine: "Boulevard",
        operator: "Ibil",
        usageType: "Público",
        connections: [{ type: "Type 2", powerKW: 50 }]
      },
      {
        title: "Ibil - Vitoria Centro",
        latitude: 42.8467,
        longitude: -2.6716,
        town: "Vitoria-Gasteiz",
        addressLine: "Plaza de la Virgen Blanca",
        operator: "Ibil",
        usageType: "Público",
        connections: [{ type: "Type 2", powerKW: 50 }]
      },
      {
        title: "Repsol - Bilbao",
        latitude: 43.2567,
        longitude: -2.9234,
        town: "Bilbao",
        addressLine: "Zabalburu",
        operator: "Repsol",
        usageType: "Público",
        connections: [{ type: "CCS", powerKW: 150 }]
      },
      {
        title: "Wenea - Parque Comercial Garbera",
        latitude: 43.3025,
        longitude: -1.9750,
        town: "Donostia-San Sebastián",
        addressLine: "Garbera",
        operator: "Wenea",
        usageType: "Público",
        connections: [{ type: "Type 2", powerKW: 22 }]
      },
      {
        title: "Tesla Supercharger - Vitoria",
        latitude: 42.8500,
        longitude: -2.6800,
        town: "Vitoria-Gasteiz",
        addressLine: "N-1",
        operator: "Tesla",
        usageType: "Tesla/Público",
        connections: [{ type: "Tesla Supercharger", powerKW: 250 }]
      },
      {
        title: "Iberdrola - Getxo",
        latitude: 43.3544,
        longitude: -3.0128,
        town: "Getxo",
        addressLine: "Avda. de los Chopos",
        operator: "Iberdrola",
        usageType: "Público",
        connections: [{ type: "Type 2", powerKW: 22 }]
      },
      {
        title: "Ibil - Barakaldo",
        latitude: 43.2958,
        longitude: -2.9889,
        town: "Barakaldo",
        addressLine: "Megapark",
        operator: "Ibil",
        usageType: "Público",
        connections: [{ type: "Type 2", powerKW: 50 }]
      }
    ];
  }
}