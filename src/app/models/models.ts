export interface GasStation {
    rotulo: string;
    direccion: string;
    municipio: string;
    provincia: string;
    latitud: number;
    longitud: number;
    horario: string;
    precioGasoleoA?: string;
    precioGasolina95?: string;
    precioGasolina98?: string;
    fecha?: string;
  }
  
  export interface ChargePoint {
    id?: number;
    title: string;
    latitude: number;
    longitude: number;
    town: string;
    addressLine: string;
    operator: string;
    usageType: string;
    connections: Connection[];
  }
  
  export interface Connection {
    type: string;
    powerKW: number;
  }
  
  export interface FilterState {
    showGasStations: boolean;
    showChargePoints: boolean;
    province: string;
    municipality: string;
    fuelType: string;
    chargePower: string;
  }
  
  export interface MarkerInfo {
    type: 'gasStation' | 'chargePoint';
    data: GasStation | ChargePoint;
  }