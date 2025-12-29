#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║  SOLUCIÓN RÁPIDA - Gasolineras Euskadi Angular 20       ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# PASO 1: Limpieza
echo "📝 PASO 1/5: Limpiando archivos conflictivos..."
rm -rf node_modules package-lock.json .angular
rm -f src/app/app.module.ts src/app/app-routing.module.ts
rm -f src/app/app.ts src/app/app.html src/app/app.css
rm -f src/app/app.component.html src/app/app.component.css
find src/app/components -name "*.html" -delete 2>/dev/null
find src/app/components -name "*.css" -delete 2>/dev/null
echo "✅ Limpieza completada"
echo ""

# PASO 2: Instrucciones
echo "📦 PASO 2/5: Reemplaza estos archivos con los artifacts:"
echo "   1. package.json"
echo "   2. angular.json"
echo "   3. tsconfig.json"
echo "   4. src/index.html"
echo "   5. src/main.ts"
echo "   6. src/app/app.config.ts"
echo "   7. src/app/app.component.ts"
echo "   8. src/app/components/*/**.component.ts (todos los componentes)"
echo ""
echo "⏸️  Presiona ENTER después de copiar los archivos..."
read

# PASO 3: Verificar estructura
echo "📋 PASO 3/5: Verificando estructura..."
if [ ! -f "src/app/app.component.ts" ]; then
    echo "❌ ERROR: No se encuentra src/app/app.component.ts"
    echo "   Asegúrate de copiar el artifact correcto"
    exit 1
fi

if [ -f "src/app/app.module.ts" ]; then
    echo "⚠️  ADVERTENCIA: Todavía existe app.module.ts (debe eliminarse)"
    echo "   Eliminando..."
    rm -f src/app/app.module.ts
fi
echo "✅ Estructura verificada"
echo ""

# PASO 4: Configurar Google Maps
echo "🗺️  PASO 4/5: Configura Google Maps API Key"
echo "   Edita src/index.html y reemplaza TU_API_KEY_AQUI"
echo "   con tu clave real de Google Maps"
echo ""
echo "   ¿Ya configuraste la API key? (s/n)"
read -r response
if [ "$response" != "s" ]; then
    echo "⏸️  Configura la API key y presiona ENTER para continuar..."
    read
fi
echo ""

# PASO 5: Instalar dependencias
echo "📥 PASO 5/5: Instalando dependencias de Angular 20..."
npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo ""
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║  ✅ INSTALACIÓN COMPLETADA CON ÉXITO                     ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo ""
    echo "🚀 Para ejecutar la aplicación:"
    echo "   npm run start"
    echo ""
    echo "📱 La aplicación se abrirá en: http://localhost:4200"
    echo ""
    echo "📌 Recuerda:"
    echo "   • Configurar Google Maps API key en src/index.html"
    echo "   • El idioma por defecto es Euskera (eu)"
    echo "   • Usa los botones de idioma para cambiar entre es/eu/en"
    echo ""
else
    echo ""
    echo "❌ ERROR durante la instalación"
    echo "Intenta:"
    echo "   1. npm cache clean --force"
    echo "   2. rm -rf node_modules package-lock.json"
    echo "   3. npm install --legacy-peer-deps"
    exit 1
fi