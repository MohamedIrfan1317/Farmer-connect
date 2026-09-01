import React, { useState, useEffect, useId } from 'react';
import { MapPin, Navigation, Compass, RefreshCw } from 'lucide-react';
import { LocationCoordinates, OrderStatus } from '../../types';

interface InteractiveMapProps {
  sellerLocation?: LocationCoordinates;
  buyerLocation?: LocationCoordinates;
  status?: OrderStatus;
  searchRadiusKm?: number;
  isSearching?: boolean;
  distanceKm?: number;
  etaMinutes?: number;
  height?: string;
  onLocationUpdate?: (loc: LocationCoordinates) => void;
  interactive?: boolean;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  sellerLocation = { lat: 10.9984, lng: 76.9620, address: 'Sulur Farm Area', city: 'Coimbatore' },
  buyerLocation = { lat: 11.0168, lng: 76.9558, address: 'Gandhipuram Center', city: 'Coimbatore' },
  status = 'ORDER_PLACED',
  searchRadiusKm = 5,
  isSearching = false,
  distanceKm = 3.8,
  etaMinutes = 25,
  height = 'h-64 sm:h-72',
  onLocationUpdate,
  interactive = true
}) => {
  const [gpsLoading, setGpsLoading] = useState(false);
  const [routeProgress, setRouteProgress] = useState(0);
  const gradientId = useId();

  // Animate route progress based on status
  useEffect(() => {
    if (status === 'SELLER_ACCEPTED' || status === 'SELLER_ASSIGNED') {
      setRouteProgress(0.1);
    } else if (status === 'SELLER_TRAVELLING') {
      const interval = setInterval(() => {
        setRouteProgress(prev => {
          if (prev >= 0.85) return 0.85;
          return prev + 0.05;
        });
      }, 1200);
      return () => clearInterval(interval);
    } else if (status === 'ARRIVING') {
      setRouteProgress(0.92);
    } else if (status === 'DELIVERED') {
      setRouteProgress(1.0);
    } else {
      setRouteProgress(0);
    }
  }, [status]);

  const handleFetchCurrentGps = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        const newLoc: LocationCoordinates = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          address: `GPS Location (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`,
          city: 'Coimbatore'
        };
        if (onLocationUpdate) {
          onLocationUpdate(newLoc);
        }
      },
      () => {
        setGpsLoading(false);
        // Fallback gracefully without crash
      },
      { timeout: 8000 }
    );
  };

  // Map coordinates in SVG viewbox (0,0 to 400,240)
  const sellerPoint = { x: 90, y: 170 };
  const buyerPoint = { x: 310, y: 65 };
  
  // Calculate intermediate position of tractor/vehicle along quadratic bezier curve
  const t = routeProgress;
  // Control point for smooth curve
  const cx = 180;
  const cy = 90;
  
  const currentX = (1 - t) * (1 - t) * sellerPoint.x + 2 * (1 - t) * t * cx + t * t * buyerPoint.x;
  const currentY = (1 - t) * (1 - t) * sellerPoint.y + 2 * (1 - t) * t * cy + t * t * buyerPoint.y;

  return (
    <div className={`relative w-full ${height} rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 shadow-inner select-none`}>
      {/* Map SVG Canvas */}
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Subtle Grid Pattern */}
          <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#292524" strokeWidth="0.8" />
          </pattern>

          {/* Glowing route line */}
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>

          {/* Pulse animation for searching radius */}
          <radialGradient id="searchGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
            <stop offset="80%" stopColor="#10b981" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Map Background with terrain texture */}
        <rect width="400" height="240" fill="#1c1917" />
        <rect width="400" height="240" fill="url(#grid)" />

        {/* Green Field Patches (Agriculture Zone) */}
        <path
          d="M 10 120 Q 50 100 80 150 T 150 200 L 20 230 Z"
          fill="#064e3b"
          opacity="0.35"
        />
        <path
          d="M 260 20 Q 310 10 350 40 T 390 100 L 320 120 Z"
          fill="#064e3b"
          opacity="0.25"
        />

        {/* River / Canal line */}
        <path
          d="M 0 60 Q 120 80 200 40 T 400 30"
          fill="none"
          stroke="#0369a1"
          strokeWidth="6"
          opacity="0.3"
        />

        {/* Main Highway / Roads */}
        <path
          d="M 40 240 Q 140 180 220 120 T 380 0"
          fill="none"
          stroke="#44403c"
          strokeWidth="10"
        />
        <path
          d="M 0 160 Q 180 150 310 65 T 400 40"
          fill="none"
          stroke="#57534e"
          strokeWidth="6"
        />

        {/* Search Radius Animation if looking for sellers */}
        {isSearching && (
          <g>
            <circle
              cx={buyerPoint.x}
              cy={buyerPoint.y}
              r="40"
              fill="url(#searchGlow)"
              className="animate-ping"
              style={{ transformOrigin: `${buyerPoint.x}px ${buyerPoint.y}px` }}
            />
            <circle
              cx={buyerPoint.x}
              cy={buyerPoint.y}
              r={searchRadiusKm * 4.5}
              fill="none"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.7"
            />
          </g>
        )}

        {/* Active Route Path from Seller to Buyer */}
        {(status !== 'ORDER_PLACED' || isSearching) && (
          <g>
            {/* Background Route shadow */}
            <path
              d={`M ${sellerPoint.x} ${sellerPoint.y} Q ${cx} ${cy} ${buyerPoint.x} ${buyerPoint.y}`}
              fill="none"
              stroke="#0f766e"
              strokeWidth="4"
              strokeDasharray="6 4"
              opacity="0.6"
            />

            {/* Progress Route */}
            {routeProgress > 0 && (
              <path
                d={`M ${sellerPoint.x} ${sellerPoint.y} Q ${cx} ${cy} ${buyerPoint.x} ${buyerPoint.y}`}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="4"
                strokeDasharray="300"
                strokeDashoffset={300 * (1 - routeProgress)}
              />
            )}
          </g>
        )}

        {/* Seller / Farm Pin */}
        <g transform={`translate(${sellerPoint.x}, ${sellerPoint.y})`}>
          <circle r="18" fill="#047857" opacity="0.25" className="animate-pulse" />
          <circle r="12" fill="#059669" stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
            🌾
          </text>
          <text x="0" y="24" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="bold">
            Farm
          </text>
        </g>

        {/* Buyer / Home Pin */}
        <g transform={`translate(${buyerPoint.x}, ${buyerPoint.y})`}>
          <circle r="18" fill="#2563eb" opacity="0.25" />
          <circle r="12" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
            🏡
          </text>
          <text x="0" y="24" textAnchor="middle" fill="#bfdbfe" fontSize="9" fontWeight="bold">
            Buyer
          </text>
        </g>

        {/* Moving Delivery Tractor/Truck Marker */}
        {routeProgress > 0 && status !== 'DELIVERED' && (
          <g transform={`translate(${currentX}, ${currentY})`}>
            <circle r="14" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" className="drop-shadow-lg" />
            <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="11">
              🚜
            </text>
          </g>
        )}
      </svg>

      {/* Top Left Live Status Pill */}
      <div className="absolute top-3 left-3 bg-stone-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-stone-700/60 shadow-lg flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-semibold text-stone-200">
          {status === 'DELIVERED'
            ? 'Arrived & Delivered'
            : status === 'SELLER_TRAVELLING'
            ? 'Farmer on the Way'
            : status === 'ARRIVING'
            ? 'Farmer Arrived Outside'
            : isSearching
            ? `Searching within ${searchRadiusKm} km`
            : `${distanceKm} km • ~${etaMinutes} mins`}
        </span>
      </div>

      {/* Top Right GPS Button */}
      {interactive && (
        <button
          type="button"
          onClick={handleFetchCurrentGps}
          disabled={gpsLoading}
          className="absolute top-3 right-3 bg-stone-900/90 hover:bg-stone-800 backdrop-blur-md p-2 rounded-xl border border-stone-700/60 text-stone-300 hover:text-white transition shadow-lg flex items-center gap-1.5 text-xs font-medium"
          title="Use Device GPS"
        >
          {gpsLoading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
          ) : (
            <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          )}
          <span>GPS</span>
        </button>
      )}

      {/* Bottom Floating Telemetry Bar */}
      <div className="absolute bottom-3 inset-x-3 bg-stone-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-stone-700/80 shadow-xl flex items-center justify-between text-xs text-stone-300">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate max-w-[140px] sm:max-w-[220px] text-stone-200 font-medium">
            {buyerLocation.address || 'Gandhipuram, Coimbatore'}
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0 font-semibold text-emerald-400">
          <span>{distanceKm} km away</span>
          <span className="text-stone-600">•</span>
          <span className="text-amber-400">{etaMinutes} mins</span>
        </div>
      </div>
    </div>
  );
};
