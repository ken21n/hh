import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Character as CharacterType } from '@/data/gameData';
import { MessageCircle, User, Briefcase } from 'lucide-react';

interface CharacterProps {
  character: CharacterType;
  onQuestStart?: (questId: string) => void;
  canInteract?: boolean;
}

export const Character: React.FC<CharacterProps> = ({
  character,
  onQuestStart,
  canInteract = true,
}) => {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleInteraction = () => {
    if (!canInteract) return;
    
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    
    setDialogueIndex((prev) => 
      prev < character.dialogue.length - 1 ? prev + 1 : 0
    );
  };

  const getCharacterEmoji = (role: string) => {
    switch (role.toLowerCase()) {
      case 'cybersecurity instructor':
        return '👨‍🏫';
      case 'senior hacker':
        return '🥷';
      case 'ai assistant':
        return '🤖';
      default:
        return '👤';
    }
  };

  return (
    <Card className="w-full max-w-sm mx-auto hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <div 
            className={`
              w-12 h-12 rounded-full flex items-center justify-center text-2xl
              bg-gradient-to-br from-blue-500 to-purple-600 cursor-pointer
              transition-transform duration-300 hover:scale-110
              ${isAnimating ? 'animate-bounce' : ''}
            `}
            onClick={handleInteraction}
          >
            {getCharacterEmoji(character.role)}
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>{character.name}</span>
            </CardTitle>
            <div className="flex items-center space-x-1 mt-1">
              <Briefcase className="w-3 h-3 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{character.role}</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Character Status */}
        <div className="flex flex-wrap gap-2 mb-3">
          {character.questGiver && (
            <Badge variant="secondary" className="text-xs">
              Quest Giver
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {character.location}
          </Badge>
        </div>

        {/* Current Dialogue */}
        <div className="bg-muted/50 rounded-lg p-3 mb-3 min-h-[60px] flex items-center">
          <p className="text-sm italic">
            "{character.dialogue[dialogueIndex]}"
          </p>
        </div>

        {/* Interaction Buttons */}
        <div className="flex space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1">
                <MessageCircle className="w-4 h-4 mr-2" />
                Talk
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <span>{getCharacterEmoji(character.role)}</span>
                  <span>{character.name}</span>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm mb-3">
                    "{character.dialogue[dialogueIndex]}"
                  </p>
                  <div className="flex justify-between items-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDialogueIndex(prev => 
                        prev > 0 ? prev - 1 : character.dialogue.length - 1
                      )}
                    >
                      ← Previous
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      {dialogueIndex + 1} / {character.dialogue.length}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDialogueIndex(prev => 
                        prev < character.dialogue.length - 1 ? prev + 1 : 0
                      )}
                    >
                      Next →
                    </Button>
                  </div>
                </div>

                {character.questGiver && (
                  <div className="border-t pt-4">
                    <p className="text-sm text-muted-foreground mb-2">
                      Available Actions:
                    </p>
                    <Button 
                      className="w-full" 
                      onClick={() => {
                        // This would trigger quest selection in a real implementation
                        console.log('Quest interaction with', character.name);
                      }}
                    >
                      View Available Quests
                    </Button>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          {canInteract && (
            <Button 
              size="sm" 
              onClick={handleInteraction}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              Interact
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};