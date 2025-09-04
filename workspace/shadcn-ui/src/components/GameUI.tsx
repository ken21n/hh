import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { GameState } from '@/data/gameData';
import { User, Star, DollarSign, Zap, Code, Network, Shield, Users } from 'lucide-react';

interface GameUIProps {
  gameState: GameState;
}

export const GameUI: React.FC<GameUIProps> = ({ gameState }) => {
  const getExperienceProgress = () => {
    const currentLevelXP = (gameState.level - 1) * 100;
    const nextLevelXP = gameState.level * 100;
    const progress = ((gameState.experience - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return Math.max(0, Math.min(100, progress));
  };

  const getSkillColor = (skill: number) => {
    if (skill >= 80) return 'bg-green-500';
    if (skill >= 60) return 'bg-blue-500';
    if (skill >= 40) return 'bg-yellow-500';
    if (skill >= 20) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-4">
      {/* Player Stats */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>{gameState.playerName}</span>
            <Badge variant="outline">Level {gameState.level}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Experience */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">Experience</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {gameState.experience} / {gameState.level * 100} XP
              </span>
            </div>
            <Progress value={getExperienceProgress()} className="h-2" />
          </div>

          {/* Money */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium">Credits</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              ${gameState.money}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Skills</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Hacking Skill */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium">Hacking</span>
              </div>
              <span className="text-sm text-muted-foreground">{gameState.skills.hacking}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${getSkillColor(gameState.skills.hacking)} rounded-full h-2 transition-all duration-500`}
                style={{ width: `${gameState.skills.hacking}%` }}
              ></div>
            </div>
          </div>

          {/* Programming Skill */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center space-x-2">
                <Code className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">Programming</span>
              </div>
              <span className="text-sm text-muted-foreground">{gameState.skills.programming}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${getSkillColor(gameState.skills.programming)} rounded-full h-2 transition-all duration-500`}
                style={{ width: `${gameState.skills.programming}%` }}
              ></div>
            </div>
          </div>

          {/* Networking Skill */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center space-x-2">
                <Network className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium">Networking</span>
              </div>
              <span className="text-sm text-muted-foreground">{gameState.skills.networking}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${getSkillColor(gameState.skills.networking)} rounded-full h-2 transition-all duration-500`}
                style={{ width: `${gameState.skills.networking}%` }}
              ></div>
            </div>
          </div>

          {/* Social Engineering Skill */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium">Social Engineering</span>
              </div>
              <span className="text-sm text-muted-foreground">{gameState.skills.socialEngineering}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${getSkillColor(gameState.skills.socialEngineering)} rounded-full h-2 transition-all duration-500`}
                style={{ width: `${gameState.skills.socialEngineering}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{gameState.completedQuests.length}</div>
              <div className="text-sm text-muted-foreground">Completed Quests</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{gameState.activeQuests.length}</div>
              <div className="text-sm text-muted-foreground">Active Quests</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};