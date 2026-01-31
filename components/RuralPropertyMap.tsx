import React, { useState, useCallback } from 'react';
import { GoogleMap, LoadScript, Polygon, Marker } from '@react-google-maps/api';

interface RuralPropertyMapProps {
  center?: { lat: number; lng: number };
  polygon?: Array<{ lat: number; lng: number }>;
  onPolygonComplete?: (polygon: Array<{ lat: number; lng: number }>) => void;
  onCenterChange?: (center: { lat: number; lng: number }) => void;
  editable?: boolean;
}

const mapContainerStyle = {
  width: '100%',
  height: '500px',
};

const defaultCenter = {
  lat: -15.7801, // Centro do Brasil
  lng: -47.9292,
};

export function RuralPropertyMap({
  center = defaultCenter,
  polygon,
  onPolygonComplete,
  onCenterChange,
  editable = false,
}: RuralPropertyMapProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [drawingMode, setDrawingMode] = useState(false);
  const [currentPolygon, setCurrentPolygon] = useState<Array<{ lat: number; lng: number }>>(
    polygon || []
  );

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const handleMapClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (drawingMode && e.latLng) {
        const newPoint = {
          lat: e.latLng.lat(),
          lng: e.latLng.lng(),
        };
        
        const updatedPolygon = [...currentPolygon, newPoint];
        setCurrentPolygon(updatedPolygon);
        
        if (onPolygonComplete && updatedPolygon.length >= 3) {
          onPolygonComplete(updatedPolygon);
        }
      }
    },
    [drawingMode, currentPolygon, onPolygonComplete]
  );

  const handleCenterChanged = useCallback(() => {
    if (map && onCenterChange) {
      const newCenter = map.getCenter();
      if (newCenter) {
        onCenterChange({
          lat: newCenter.lat(),
          lng: newCenter.lng(),
        });
      }
    }
  }, [map, onCenterChange]);

  const toggleDrawingMode = () => {
    setDrawingMode(!drawingMode);
    if (!drawingMode) {
      setCurrentPolygon([]);
    }
  };

  const clearPolygon = () => {
    setCurrentPolygon([]);
    if (onPolygonComplete) {
      onPolygonComplete([]);
    }
  };

  const polygonOptions = {
    fillColor: '#4338ca',
    fillOpacity: 0.2,
    strokeColor: '#4338ca',
    strokeOpacity: 0.8,
    strokeWeight: 2,
    clickable: false,
    draggable: false,
    editable: editable && drawingMode,
    geodesic: false,
  };

  if (!apiKey) {
    return (
      <div className="bg-slate-100 rounded-lg p-8 text-center">
        <p className="text-slate-600">
          ⚠️ Google Maps API Key não configurada. 
          <br />
          Adicione <code className="bg-slate-200 px-2 py-1 rounded">VITE_GOOGLE_MAPS_API_KEY</code> no arquivo .env
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      <LoadScript googleMapsApiKey={apiKey}>
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={14}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onClick={handleMapClick}
          onCenterChanged={handleCenterChanged}
          options={{
            mapTypeId: 'satellite',
            mapTypeControl: true,
            streetViewControl: false,
            fullscreenControl: true,
          }}
        >
          {/* Marker for center */}
          <Marker position={center} />

          {/* Property Polygon */}
          {currentPolygon.length >= 3 && (
            <Polygon paths={currentPolygon} options={polygonOptions} />
          )}

          {/* Drawing points */}
          {drawingMode &&
            currentPolygon.map((point, index) => (
              <Marker
                key={index}
                position={point}
                icon={{
                  path: google.maps.SymbolPath.CIRCLE,
                  scale: 6,
                  fillColor: '#4338ca',
                  fillOpacity: 1,
                  strokeColor: '#ffffff',
                  strokeWeight: 2,
                }}
              />
            ))}
        </GoogleMap>
      </LoadScript>

      {/* Drawing Controls */}
      {editable && (
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 space-y-2">
          <button
            onClick={toggleDrawingMode}
            className={`w-full px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
              drawingMode
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-[#4338ca] text-white hover:bg-[#3730a3]'
            }`}
          >
            {drawingMode ? '🛑 Parar Desenho' : '✏️ Desenhar Limites'}
          </button>
          
          {currentPolygon.length > 0 && (
            <button
              onClick={clearPolygon}
              className="w-full px-4 py-2 rounded-lg font-semibold text-sm bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors"
            >
              🗑️ Limpar
            </button>
          )}
          
          <div className="text-xs text-slate-600 text-center pt-2 border-t">
            {drawingMode ? (
              <span>Clique no mapa para adicionar pontos</span>
            ) : (
              <span>{currentPolygon.length} pontos desenhados</span>
            )}
          </div>
        </div>
      )}

      {/* Area Calculation */}
      {currentPolygon.length >= 3 && (
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
            Área Aproximada
          </div>
          <div className="text-2xl font-black text-[#4338ca]">
            {calculateArea(currentPolygon).toFixed(2)} ha
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Calculate polygon area in hectares using Shoelace formula
 */
function calculateArea(polygon: Array<{ lat: number; lng: number }>): number {
  if (polygon.length < 3) return 0;

  const earthRadius = 6371000; // meters
  let area = 0;

  for (let i = 0; i < polygon.length; i++) {
    const j = (i + 1) % polygon.length;
    const xi = (polygon[i].lng * Math.PI) / 180;
    const yi = (polygon[i].lat * Math.PI) / 180;
    const xj = (polygon[j].lng * Math.PI) / 180;
    const yj = (polygon[j].lat * Math.PI) / 180;

    area += xi * Math.sin(yj) - xj * Math.sin(yi);
  }

  area = Math.abs(area * earthRadius * earthRadius) / 2;
  return area / 10000; // Convert to hectares
}
