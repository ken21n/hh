import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { locations, Location } from '@/data/gameData';
import { MapPin, Lock } from 'lucide-react';

interface GameMapProps {
  currentLocation: string;
  onLocationChange: (locationId: string) => void;
  completedQuests: string[];
}

export const GameMap: React.FC<GameMapProps> = ({
  currentLocation,
  onLocationChange,
  completedQuests,
}) => {
  const isLocationAvailable = (location: Location) => {
    if (location.id === 'warehouse') {
      // Warehouse unlocks after completing tutorial
      return completedQuests.includes('tutorial-001');
    }
    return location.available;
  };

  return (
    <Card className="w-full h-96 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <CardContent className="p-4 h-full relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        
        {/* Map Title */}
        <div className="text-center mb-4 relative z-10">
          <h2 className="text-2xl font-bold text-white mb-2">🌐 Cyber World Map</h2>
          <Badge variant="outline" className="text-cyan-400 border-cyan-400">
            Navigate to different locations
          </Badge>
        </div>

        {/* Locations */}
        <div className="relative h-full">
          {locations.map((location) => {
            const available = isLocationAvailable(location);
            const isCurrent = location.id === currentLocation;
            
            return (
              <div
                key={location.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: location.x, top: location.y }}
              >
                <div className="flex flex-col items-center space-y-2">
                  {/* Location Icon */}
                  <div
                    className={`
                      w-16 h-16 rounded-full flex items-center justify-center text-2xl
                      transition-all duration-300 cursor-pointer transform hover:scale-110
                      ${isCurrent 
                        ? 'bg-cyan-500 shadow-lg shadow-cyan-500/50 animate-pulse' 
                        : available 
                          ? 'bg-blue-600 hover:bg-blue-500 shadow-md' 
                          : 'bg-gray-600 cursor-not-allowed'
                      }
                    `}
                    onClick={() => available && !isCurrent && onLocationChange(location.id)}
                  >
                    {available ? (
                      <span>{location.backgroundImage}</span>
                    ) : (
                      <Lock className="w-6 h-6 text-gray-400" />
                    )}
                  </div>

                  {/* Location Info */}
                  <div className="text-center">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      <span className="text-sm font-medium text-white">
                        {location.name}
                      </span>
                    </div>
                    
                    {isCurrent && (
                      <Badge className="mt-1 bg-cyan-500 text-xs">
                        Current Location
                      </Badge>
                    )}
                    
                    {!available && (
                      <Badge variant="secondary" className="mt-1 text-xs">
                        Locked
                      </Badge>
                    )}
                  </div>

                  {/* Travel Button */}
                  {available && !isCurrent && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
                      onClick={() => onLocationChange(location.id)}
                    >
                      Travel (1h)
                    </Button>
                  )}
                </div>

                {/* Connection Lines */}
                {isCurrent && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="w-20 h-20 border-2 border-cyan-400 rounded-full animate-ping opacity-75"></div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Animated Background Elements */}
          <div className="absolute top-10 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute top-20 right-20 w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse delay-500"></div>
        </div>
      </CardContent>
    </Card>
  );
};