import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Quest, quests } from '@/data/gameData';
import { Target, CheckCircle, Clock, Star, Zap } from 'lucide-react';

interface QuestSystemProps {
  activeQuests: string[];
  completedQuests: string[];
  currentLocation: string;
  onQuestComplete: (questId: string) => void;
  onQuestStart: (questId: string) => void;
}

export const QuestSystem: React.FC<QuestSystemProps> = ({
  activeQuests,
  completedQuests,
  currentLocation,
  onQuestComplete,
  onQuestStart,
}) => {
  const [selectedQuest, setSelectedQuest] = useState<string | null>(null);

  const getAvailableQuests = () => {
    return quests.filter(quest => {
      const isNotStarted = !activeQuests.includes(quest.id) && !completedQuests.includes(quest.id);
      const hasRequirements = !quest.requirements || 
        quest.requirements.every(req => completedQuests.includes(req));
      const isInLocation = quest.location === currentLocation;
      
      return isNotStarted && hasRequirements && isInLocation;
    });
  };

  const getActiveQuests = () => {
    return quests.filter(quest => activeQuests.includes(quest.id));
  };

  const getCompletedQuests = () => {
    return quests.filter(quest => completedQuests.includes(quest.id));
  };

  const getDifficultyColor = (difficulty: Quest['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const simulateQuestProgress = (questId: string) => {
    // Simulate quest completion for demo purposes
    setTimeout(() => {
      onQuestComplete(questId);
    }, 2000);
  };

  const QuestCard: React.FC<{ quest: Quest; type: 'available' | 'active' | 'completed' }> = ({ quest, type }) => (
    <Card className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
      selectedQuest === quest.id ? 'ring-2 ring-blue-500' : ''
    }`} onClick={() => setSelectedQuest(quest.id)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg flex items-center space-x-2">
            {type === 'completed' ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : type === 'active' ? (
              <Clock className="w-5 h-5 text-blue-500 animate-spin" />
            ) : (
              <Target className="w-5 h-5 text-gray-500" />
            )}
            <span className="text-sm">{quest.title}</span>
          </CardTitle>
          <Badge className={`${getDifficultyColor(quest.difficulty)} text-white text-xs`}>
            {quest.difficulty}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {quest.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">{quest.reward} XP</span>
          </div>
          <Badge variant="outline" className="text-xs">
            {quest.location}
          </Badge>
        </div>

        {type === 'active' && (
          <div className="space-y-2">
            <Progress value={Math.random() * 100} className="h-2" />
            <Button 
              size="sm" 
              className="w-full"
              onClick={(e) => {
                e.stopPropagation();
                simulateQuestProgress(quest.id);
              }}
            >
              <Zap className="w-4 h-4 mr-2" />
              Complete Quest
            </Button>
          </div>
        )}

        {type === 'available' && (
          <Button 
            size="sm" 
            variant="outline" 
            className="w-full"
            onClick={(e) => {
              e.stopPropagation();
              onQuestStart(quest.id);
            }}
          >
            Start Quest
          </Button>
        )}

        {type === 'completed' && (
          <div className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Completed</span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-6 h-6" />
            <span>Quest Management System</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="active" className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Active ({activeQuests.length})</span>
              </TabsTrigger>
              <TabsTrigger value="available" className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Available ({getAvailableQuests().length})</span>
              </TabsTrigger>
              <TabsTrigger value="completed" className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Completed ({completedQuests.length})</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4 mt-4">
              {getActiveQuests().length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No active quests. Check available quests to get started!</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {getActiveQuests().map(quest => (
                    <QuestCard key={quest.id} quest={quest} type="active" />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="available" className="space-y-4 mt-4">
              {getAvailableQuests().length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No quests available at this location. Try visiting other areas!</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {getAvailableQuests().map(quest => (
                    <QuestCard key={quest.id} quest={quest} type="available" />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4 mt-4">
              {getCompletedQuests().length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No completed quests yet. Start your hacking journey!</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {getCompletedQuests().map(quest => (
                    <QuestCard key={quest.id} quest={quest} type="completed" />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};