import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Play, Shield, Code, Network, Users, Target } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Shield className="w-6 h-6 text-red-500" />,
      title: "Ethical Hacking",
      description: "Learn penetration testing and vulnerability assessment"
    },
    {
      icon: <Code className="w-6 h-6 text-blue-500" />,
      title: "Programming Skills",
      description: "Develop coding abilities for cybersecurity tools"
    },
    {
      icon: <Network className="w-6 h-6 text-green-500" />,
      title: "Network Security",
      description: "Master network protocols and security measures"
    },
    {
      icon: <Users className="w-6 h-6 text-purple-500" />,
      title: "Social Engineering",
      description: "Understand human psychology in security contexts"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Hero Section */}
        <div className="space-y-6">
          <div className="space-y-4">
            <Badge variant="outline" className="text-cyan-400 border-cyan-400 px-4 py-2">
              🚀 Interactive Cybersecurity Game
            </Badge>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Hacker Apprentice
            </h1>
            <h2 className="text-2xl text-gray-300 font-medium">
              Master the Art of Ethical Hacking
            </h2>
          </div>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Embark on an epic journey as a cybersecurity apprentice. Complete quests, develop your skills, 
            and become a master ethical hacker in this immersive 2D adventure game.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-3 text-lg"
              onClick={() => navigate('/game')}
            >
              <Play className="w-5 h-5 mr-2" />
              Start Your Journey
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-8 py-3 text-lg"
            >
              <Target className="w-5 h-5 mr-2" />
              View Demo
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-white">
                  {feature.icon}
                  <span>{feature.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Game Features */}
        <Card className="bg-slate-800/30 border-slate-700 mt-12">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Game Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <h3 className="font-semibold text-cyan-400 mb-2">🗺️ Interactive Map</h3>
                <p className="text-gray-300 text-sm">
                  Explore different locations including the Cyber Security School and Underground Warehouse
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-purple-400 mb-2">🎯 Quest System</h3>
                <p className="text-gray-300 text-sm">
                  Complete challenging missions involving website penetration testing and virus creation
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-pink-400 mb-2">⏰ Time Management</h3>
                <p className="text-gray-300 text-sm">
                  Experience day/night cycles and manage your time effectively to complete objectives
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-gray-500 text-sm mt-12">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">Educational content focused on ethical hacking and cybersecurity</p>
        </div>
      </div>
    </div>
  );
}