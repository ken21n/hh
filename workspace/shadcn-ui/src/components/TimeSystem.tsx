import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { timeLabels } from '@/data/gameData';
import { Clock, Calendar, Sun, Moon, Sunrise, Sunset } from 'lucide-react';

interface TimeSystemProps {
  day: number;
  time: number;
  onAdvanceTime: (hours: number) => void;
}

export const TimeSystem: React.FC<TimeSystemProps> = ({
  day,
  time,
  onAdvanceTime,
}) => {
  const getTimeOfDay = () => {
    if (time >= 6 && time < 12) return 'morning';
    if (time >= 12 && time < 18) return 'afternoon';
    if (time >= 18 && time < 22) return 'evening';
    return 'night';
  };

  const getTimeIcon = () => {
    const timeOfDay = getTimeOfDay();
    switch (timeOfDay) {
      case 'morning': return <Sunrise className="w-5 h-5 text-yellow-500" />;
      case 'afternoon': return <Sun className="w-5 h-5 text-orange-500" />;
      case 'evening': return <Sunset className="w-5 h-5 text-red-500" />;
      case 'night': return <Moon className="w-5 h-5 text-blue-400" />;
    }
  };

  const getTimeColor = () => {
    const timeOfDay = getTimeOfDay();
    switch (timeOfDay) {
      case 'morning': return 'from-yellow-400 to-orange-400';
      case 'afternoon': return 'from-orange-400 to-red-400';
      case 'evening': return 'from-red-400 to-purple-400';
      case 'night': return 'from-blue-400 to-indigo-400';
    }
  };

  const getDayName = () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return days[(day - 1) % 7];
  };

  return (
    <Card className={`bg-gradient-to-r ${getTimeColor()} text-white shadow-lg`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          {/* Current Time Display */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              {getTimeIcon()}
              <div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-bold text-lg">{timeLabels[time]}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{getDayName()}, Day {day}</span>
                </div>
              </div>
            </div>
            
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              {getTimeOfDay()}
            </Badge>
          </div>

          {/* Time Control Buttons */}
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => onAdvanceTime(1)}
            >
              +1h
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => onAdvanceTime(4)}
            >
              +4h
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => onAdvanceTime(8)}
            >
              Sleep (8h)
            </Button>
          </div>
        </div>

        {/* Time Progress Bar */}
        <div className="mt-3">
          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2 transition-all duration-500"
              style={{ width: `${(time / 24) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs mt-1 opacity-75">
            <span>12 AM</span>
            <span>12 PM</span>
            <span>11 PM</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};