import React from 'react';
import { Eye, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Arena } from '@/hooks/useArenas';

interface ArenaCardProps {
  arena: Arena;
  onExplore: (arena: Arena) => void;
}

const ArenaCard: React.FC<ArenaCardProps> = ({ arena, onExplore }) => {
  return (
    <Card className="overflow-hidden hover:shadow-glow transition-all duration-300 hover:-translate-y-1 card-gradient border-border/50 group">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-lg mb-4 group">
          <img 
            src={arena.thumnail_url || '/placeholder.svg'} 
            alt={arena.namn || 'Arena'}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <CardHeader className="p-0 pb-3">
          <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
            {arena.namn}
          </h3>
          <CardDescription className="text-muted-foreground">
            {arena.beskrivning}
          </CardDescription>
        </CardHeader>
        
        <div className="p-4 pt-0">
          <Button 
            onClick={() => onExplore(arena)}
            className="w-full accent-gradient hover:opacity-90 text-accent-foreground font-medium transition-all duration-300 hover:shadow-glow"
          >
            <Eye className="h-4 w-4 mr-2" />
            Utforska Arena
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ArenaCard;