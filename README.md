# 🗺️ Gasolineras Euskadi - Aplicación Angular Trilingüe

Aplicación web para visualizar gasolineras y puntos de recarga eléctrica en el País Vasco con soporte para **Español**, **Euskera** e **Inglés**.

## 🌟 Características

- ✅ **Trilingüe**: Español, Euskera (idioma por defecto), Inglés
- 🗺️ Integración con **Google Maps**
- ⛽ Datos en tiempo real de gasolineras del **Ministerio**
- ⚡ Puntos de recarga eléctrica de **Open Charge Map**
- 🔍 **Filtros avanzados**: por provincia, municipio, tipo de combustible, potencia
- 📱 **Responsive design**: funciona en móviles y tablets
- 🎨 **UI moderna**: con leyenda colapsable

## 🚀 Instalación Rápida

```bash
# 1. Clonar o crear el proyecto
ng new gasolineras-euskadi --routing --style=css
cd gasolineras-euskadi

# 2. Instalar dependencias
npm install @ngx-translate/core @ngx-translate/http-loader @angular/google-maps
npm install --save-dev @types/google.maps

# 3. Copiar todos los archivos de los artifacts

# 4. Configurar Google Maps API key en src/index.html
# <script src="https://maps.googleapis.com/maps/api/js?key=TU_API_KEY"></script>

# 5. Ejecutar
ng serve
```

## 📁 Estructura del Proyecto

```
gasolineras-euskadi/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── filters/           # Panel de filtros
│   │   │   ├── map/               # Mapa de Google
│   │   │   ├── legend/            # Leyenda colapsable
│   │   │   └── language-selector/ # Selector de idioma
│   │   ├── models/
│   │   │   └── models.ts          # Interfaces TypeScript
│   │   ├── services/
│   │   │   └── data.service.ts    # Servicio de datos
│   │   ├── app.component.ts       # Componente principal
│   │   ├── app.component.html
│   │   └── app.module.ts          # Módulo principal
│   ├── assets/
│   │   └── i18n/                  # Traducciones
│   │       ├── es.json            # Español
│   │       ├── eu.json            # Euskera
│   │       └── en.json            # Inglés
│   └── styles.css                 # Estilos globales
└── package.json
```

## 🌐 Internacionalización (i18n)

La aplicación usa **ngx-translate** para gestionar las traducciones.

### Cambiar idioma:

```typescript
// En cualquier componente
constructor(private translate: TranslateService) {}

changeLanguage(lang: 'es' | 'eu' | 'en') {
  this.translate.use(lang);
}
```

### Usar traducciones en templates:

```html
<!-- Texto simple -->
{{ 'FILTERS.TITLE' | translate }}

<!-- Con interpolación -->
{{ 'RESULTS.SHOWING' | translate }} {{ count }}
```

### Añadir nuevas traducciones:

Edita los archivos en `src/assets/i18n/`:

```json
{
  "NUEVA_CLAVE": {
    "TITULO": "Texto en español"
  }
}
```

## 🗺️ APIs Utilizadas

1. **Gasolineras**: 
   - Ministerio de Industria, Comercio y Turismo
   - `https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/`

2. **Puntos de Recarga**:
   - Open Charge Map API
   - `https://api.openchargemap.io/v3/poi/`

3. **Mapas**:
   - Google Maps JavaScript API
   - Se requiere API key

## 🔧 Configuración

### Google Maps API Key:

1. Obtén una API key en [Google Cloud Console](https://console.cloud.google.com/)
2. Habilita "Maps JavaScript API"
3. Añade la key en `src/index.html`:

```html
<script src="https://maps.googleapis.com/maps/api/js?key=TU_API_KEY_AQUI"></script>
```

### Idioma por defecto:

Edita `src/app/app.module.ts`:

```typescript
TranslateModule.forRoot({
  defaultLanguage: 'eu', // Cambia a 'es' o 'en'
  // ...
})
```

## 🎨 Personalización

### Cambiar colores:

Edita `src/styles.css` y los estilos de componentes individuales.

### Añadir más provincias:

1. Edita `src/app/services/data.service.ts`
2. Añade URLs de la API del Ministerio
3. Actualiza las traducciones en `i18n/*.json`

### Personalizar filtros:

Edita `src/app/components/filters/filters.component.ts`

## 📱 Responsive Design

La aplicación se adapta automáticamente a:
- 📱 **Móviles** (<768px): Leyenda colapsada por defecto
- 💻 **Tablets/Desktop** (≥768px): Leyenda expandida

## 🧪 Testing

```bash
# Unit tests
ng test

# E2E tests
ng e2e
```

## 📦 Build para Producción

```bash
ng build --configuration production
```

Los archivos se generarán en `dist/gasolineras-euskadi/`

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Añadir nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🙏 Agradecimientos

- Ministerio de Industria, Comercio y Turismo (España)
- Open Charge Map
- Google Maps
- Comunidad Angular
- ngx-translate

## 📞 Soporte

Para preguntas o problemas, abre un issue en GitHub.

---

**Hecho con ❤️ para el País Vasco / Euskadi**

🏴 Euskaraz | 🇪🇸 En español | 🇬🇧 In English# gasolineras-angular
# gasolineras-angular
# gasolineras-angular
