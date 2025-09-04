import React from 'react';
import { useGameState } from '@/hooks/useGameState';
import { GameMap } from '@/components/GameMap';
import { AnimatedCharacter } from '@/components/AnimatedCharacter';
import { QuestSystem } from '@/components/QuestSystem';
import { TimeSystem } from '@/components/TimeSystem';
import { GameUI } from '@/components/GameUI';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { characters, locations } from '@/data/gameData';
import { Map, Users, Target, Settings, RotateCcw } from 'lucide-react';

export default function Game() {
  const {
    gameState,
    advanceTime,
    completeQuest,
    startQuest,
    changeLocation,
    resetGame,
  } = useGameState();

  const getCurrentLocationCharacters = () => {
    return characters.filter(char => char.location === gameState.currentLocation);
  };

  const getCurrentLocation = () => {
    return locations.find(loc => loc.id === gameState.currentLocation);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
            🥷 Hacker Apprentice: Cyber Quest
          </h1>
          <p className="text-gray-300 animate-in fade-in delay-300 duration-700">
            Master the art of ethical hacking and cybersecurity
          </p>
        </div>

        {/* Time System */}
        <TimeSystem
          day={gameState.day}
          time={gameState.time}
          onAdvanceTime={advanceTime}
        />

        {/* Main Game Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Player Stats */}
          <div className="lg:col-span-1">
            <GameUI gameState={gameState} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="map" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="map" className="flex items-center space-x-2">
                  <Map className="w-4 h-4" />
                  <span>Map</span>
                </TabsTrigger>
                <TabsTrigger value="characters" className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Characters</span>
                </TabsTrigger>
                <TabsTrigger value="quests" className="flex items-center space-x-2">
                  <Target className="w-4 h-4" />
                  <span>Quests</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </TabsTrigger>
              </TabsList>

              {/* Map Tab */}
              <TabsContent value="map" className="space-y-4">
                <Card className="animate-in fade-in slide-in-from-bottom duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Map className="w-5 h-5" />
                      <span>Current Location: {getCurrentLocation()?.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {getCurrentLocation()?.description}
                    </p>
                    <GameMap
                      currentLocation={gameState.currentLocation}
                      onLocationChange={changeLocation}
                      completedQuests={gameState.completedQuests}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Characters Tab */}
              <TabsContent value="characters" className="space-y-4">
                <Card className="animate-in fade-in slide-in-from-bottom duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="w-5 h-5" />
                      <span>Characters at {getCurrentLocation()?.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {getCurrentLocationCharacters().length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground animate-in fade-in duration-700">
                        <Users className="w-12 h-12 mx-auto mb-4 opacity-50 animate-pulse" />
                        <p>No characters at this location.</p>
                        <p className="text-sm">Try visiting other areas to meet NPCs!</p>
                      </div>
                    ) : (
                      <div className="grid gap-4 md:grid-cols-2">
                        {getCurrentLocationCharacters().map((character, index) => (
                          <div 
                            key={character.id}
                            className="animate-in fade-in slide-in-from-left duration-500"
                            style={{ animationDelay: `${index * 200}ms` }}
                          >
                            <AnimatedCharacter
                              character={character}
                              onQuestStart={startQuest}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Quests Tab */}
              <TabsContent value="quests">
                <div className="animate-in fade-in slide-in-from-bottom duration-500">
                  <QuestSystem
                    activeQuests={gameState.activeQuests}
                    completedQuests={gameState.completedQuests}
                    currentLocation={gameState.currentLocation}
                    onQuestComplete={completeQuest}
                    onQuestStart={startQuest}
                  />
                </div>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <Card className="animate-in fade-in slide-in-from-bottom duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="w-5 h-5" />
                      <span>Game Settings</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Game Progress</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <strong>Level:</strong> {gameState.level}
                          </div>
                          <div>
                            <strong>Experience:</strong> {gameState.experience} XP
                          </div>
                          <div>
                            <strong>Credits:</strong> ${gameState.money}
                          </div>
                          <div>
                            <strong>Day:</strong> {gameState.day}
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <h3 className="text-lg font-semibold mb-2 text-red-600">Danger Zone</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          This will reset all your progress and start a new game.
                        </p>
                        <Button
                          variant="destructive"
                          onClick={resetGame}
                          className="flex items-center space-x-2 group"
                        >
                          <RotateCcw className="w-4 h-4 group-hover:animate-spin" />
                          <span>Reset Game</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}