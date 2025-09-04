import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Character as CharacterType } from '@/data/gameData';
import { MessageCircle, User, Briefcase } from 'lucide-react';

interface AnimatedCharacterProps {
  character: CharacterType;
  onQuestStart?: (questId: string) => void;
  canInteract?: boolean;
}

export const AnimatedCharacter: React.FC<AnimatedCharacterProps> = ({
  character,
  onQuestStart,
  canInteract = true,
}) => {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationState, setAnimationState] = useState<'idle' | 'talking' | 'excited' | 'thinking'>('idle');

  // Auto-animate character every few seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (animationState === 'idle') {
        const animations = ['thinking', 'excited'];
        const randomAnimation = animations[Math.floor(Math.random() * animations.length)] as typeof animationState;
        setAnimationState(randomAnimation);
        
        setTimeout(() => {
          setAnimationState('idle');
        }, 2000);
      }
    }, 5000 + Math.random() * 5000); // Random interval between 5-10 seconds

    return () => clearInterval(interval);
  }, [animationState]);

  const handleInteraction = () => {
    if (!canInteract) return;
    
    setIsAnimating(true);
    setAnimationState('talking');
    
    setTimeout(() => {
      setIsAnimating(false);
      setAnimationState('idle');
    }, 1000);
    
    setDialogueIndex((prev) => 
      prev < character.dialogue.length - 1 ? prev + 1 : 0
    );
  };

  const getCharacterSprite = (role: string, state: typeof animationState) => {
    const baseSize = "text-4xl";
    const animationClass = getAnimationClass(state);
    
    switch (role.toLowerCase()) {
      case 'cybersecurity instructor':
        return (
          <div className={`${baseSize} ${animationClass} relative`}>
            👨‍🏫
            {state === 'thinking' && (
              <div className="absolute -top-2 -right-2 text-xs animate-bounce">💭</div>
            )}
            {state === 'excited' && (
              <div className="absolute -top-2 -right-2 text-xs animate-pulse">⚡</div>
            )}
          </div>
        );
      case 'senior hacker':
        return (
          <div className={`${baseSize} ${animationClass} relative`}>
            🥷
            {state === 'thinking' && (
              <div className="absolute -top-2 -right-2 text-xs animate-bounce">🔍</div>
            )}
            {state === 'excited' && (
              <div className="absolute -top-2 -right-2 text-xs animate-pulse">💻</div>
            )}
          </div>
        );
      case 'ai assistant':
        return (
          <div className={`${baseSize} ${animationClass} relative`}>
            🤖
            {state === 'thinking' && (
              <div className="absolute -top-2 -right-2 text-xs animate-spin">⚙️</div>
            )}
            {state === 'excited' && (
              <div className="absolute -top-2 -right-2 text-xs animate-pulse">✨</div>
            )}
          </div>
        );
      default:
        return (
          <div className={`${baseSize} ${animationClass}`}>
            👤
          </div>
        );
    }
  };

  const getAnimationClass = (state: typeof animationState) => {
    switch (state) {
      case 'talking':
        return 'animate-bounce';
      case 'excited':
        return 'animate-pulse scale-110';
      case 'thinking':
        return 'animate-pulse';
      default:
        return 'hover:scale-105 transition-transform duration-300';
    }
  };

  const getCharacterMood = () => {
    switch (animationState) {
      case 'talking':
        return 'Speaking...';
      case 'excited':
        return 'Excited!';
      case 'thinking':
        return 'Thinking...';
      default:
        return 'Available';
    }
  };

  return (
    <Card className="w-full max-w-sm mx-auto hover:shadow-lg transition-all duration-300 overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          {/* Animated Character Sprite */}
          <div 
            className={`
              w-20 h-20 rounded-full flex items-center justify-center
              bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 cursor-pointer
              transition-all duration-500 relative overflow-hidden
              ${isAnimating ? 'animate-wiggle' : ''}
            `}
            onClick={handleInteraction}
          >
            {/* Character Sprite */}
            <div className="relative z-10">
              {getCharacterSprite(character.role, animationState)}
            </div>
            
            {/* Animated Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 animate-pulse"></div>
            
            {/* Interaction Ripple Effect */}
            {isAnimating && (
              <div className="absolute inset-0 border-2 border-white/50 rounded-full animate-ping"></div>
            )}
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
            
            {/* Character Mood Indicator */}
            <Badge 
              variant={animationState === 'idle' ? 'secondary' : 'default'}
              className={`mt-2 text-xs transition-all duration-300 ${
                animationState === 'excited' ? 'bg-green-500 animate-pulse' :
                animationState === 'thinking' ? 'bg-yellow-500' :
                animationState === 'talking' ? 'bg-blue-500 animate-bounce' :
                'bg-gray-500'
              }`}
            >
              {getCharacterMood()}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Character Status */}
        <div className="flex flex-wrap gap-2 mb-3">
          {character.questGiver && (
            <Badge variant="secondary" className="text-xs animate-pulse">
              Quest Giver
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {character.location}
          </Badge>
        </div>

        {/* Animated Dialogue Bubble */}
        <div className={`
          bg-muted/50 rounded-lg p-3 mb-3 min-h-[60px] flex items-center relative
          transition-all duration-500 border-l-4 
          ${animationState === 'talking' ? 'border-blue-500 bg-blue-50/50' : 'border-gray-300'}
        `}>
          <p className={`text-sm italic transition-all duration-300 ${
            animationState === 'talking' ? 'text-blue-800 font-medium' : ''
          }`}>
            "{character.dialogue[dialogueIndex]}"
          </p>
          
          {/* Speech Bubble Animation */}
          {animationState === 'talking' && (
            <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
              <div className="w-0 h-0 border-l-8 border-l-blue-200 border-t-4 border-t-transparent border-b-4 border-b-transparent animate-pulse"></div>
            </div>
          )}
        </div>

        {/* Interaction Buttons */}
        <div className="flex space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1 group">
                <MessageCircle className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Talk
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <div className="animate-pulse">
                    {getCharacterSprite(character.role, 'talking')}
                  </div>
                  <span>{character.name}</span>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-sm mb-3 animate-in fade-in duration-500">
                    "{character.dialogue[dialogueIndex]}"
                  </p>
                  <div className="flex justify-between items-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:animate-pulse"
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
                      className="hover:animate-pulse"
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
                      className="w-full group animate-in slide-in-from-bottom duration-500" 
                      onClick={() => {
                        console.log('Quest interaction with', character.name);
                      }}
                    >
                      <span className="group-hover:animate-bounce">🎯</span>
                      <span className="ml-2">View Available Quests</span>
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
              className={`
                bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700
                transition-all duration-300 group
                ${isAnimating ? 'animate-pulse scale-105' : ''}
              `}
            >
              <span className="group-hover:animate-bounce">💬</span>
              <span className="ml-1">Interact</span>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Custom CSS animations
const customAnimations = `
  @keyframes wiggle {
    0%, 7% { transform: rotateZ(0); }
    15% { transform: rotateZ(-15deg); }
    20% { transform: rotateZ(10deg); }
    25% { transform: rotateZ(-10deg); }
    30% { transform: rotateZ(6deg); }
    35% { transform: rotateZ(-4deg); }
    40%, 100% { transform: rotateZ(0); }
  }
  
  .animate-wiggle {
    animation: wiggle 0.8s ease-in-out;
  }
`;

// Inject custom styles
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = customAnimations;
  document.head.appendChild(styleElement);
}