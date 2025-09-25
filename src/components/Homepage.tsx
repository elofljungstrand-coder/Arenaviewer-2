import React, { useState } from 'react';
import { Search, MapPin, Eye, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useArenas } from '@/hooks/useArenas';
import { useNavigate } from 'react-router-dom';
import ArenaCard from './ArenaCard';

const Homepage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { data: arenas, isLoading, error } = useArenas();

  const filteredArenas = arenas?.filter(arena =>
    arena.namn?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    arena.beskrivning?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleExploreArena = (arena: { id: number }) => {
    navigate(`/arena/${arena.id}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Laddar arenor...</p>
        </div>
      </div>
    );
  }

  if (error) {
    const errorMessage = error instanceof Error ? error.message : 'Okänt fel';
    console.error('🚨 Homepage error:', error);
    
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 mx-auto mb-4 bg-destructive/10 rounded-full flex items-center justify-center">
            <Search className="h-8 w-8 text-destructive" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Kunde inte ladda arenor</h2>
          <p className="text-muted-foreground mb-4">
            {errorMessage.includes('Database error') 
              ? 'Databasfel: Kontrollera Supabase-konfigurationen'
              : 'Kontrollera din internetanslutning och försök igen'
            }
          </p>
          <details className="mb-4 text-left">
            <summary className="text-sm text-muted-foreground cursor-pointer hover:text-foreground">
              Teknisk information
            </summary>
            <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto">
              {errorMessage}
            </pre>
          </details>
          <Button 
            onClick={() => window.location.reload()}
            className="w-full"
          >
            Försök igen
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 hero-gradient opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 opacity-30" />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Premium Arena Experience</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Upplev Arenor i{' '}
              <span className="bg-gradient-to-r from-accent to-yellow-400 bg-clip-text text-transparent">
                360°
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Utforska Sveriges främsta evenemangslokaler med interaktiva kartor och 
              immersiva panoramaupplevelser. Se varje plats innan du köper din biljett.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="accent-gradient hover:opacity-90 text-accent-foreground font-semibold px-8 py-3 transition-all duration-300 hover:shadow-glow hover:scale-105"
              >
                <Eye className="h-5 w-5 mr-2" />
                Börja Utforska
              </Button>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                <span>{arenas?.length || 0} arenor tillgängliga</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 px-4 bg-card/30 border-y border-border/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-2xl">
          <div className="relative animate-slide-up">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Sök efter arena, stad eller typ av evenemang..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-3 text-lg bg-background/80 border-border/50 focus:border-accent transition-all duration-300"
            />
          </div>
          
          {searchTerm && (
            <div className="mt-4 text-center">
              <p className="text-muted-foreground">
                Visar {filteredArenas.length} av {arenas?.length || 0} arenor
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Arenas Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tillgängliga Arenor
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Välj en arena nedan för att utforska dess layout och uppleva 360° vyer från olika sektioner
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
            {filteredArenas.map((arena, index) => (
              <div 
                key={arena.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ArenaCard arena={arena} onExplore={handleExploreArena} />
              </div>
            ))}
          </div>
          
          {filteredArenas.length === 0 && searchTerm && (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Inga arenor hittades
              </h3>
              <p className="text-muted-foreground mb-4">
                Försök med andra sökord eller rensa sökningen
              </p>
              <Button 
                variant="outline" 
                onClick={() => setSearchTerm('')}
                className="hover:bg-accent hover:text-accent-foreground"
              >
                Rensa Sökning
              </Button>
            </div>
          )}
          
          {filteredArenas.length === 0 && !searchTerm && arenas && arenas.length === 0 && (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <MapPin className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Inga arenor hittades
              </h3>
              <p className="text-muted-foreground mb-4">
                Lägg till en arena i Supabase för att komma igång.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border/50 py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-accent to-yellow-400 rounded-full flex items-center justify-center">
              <Eye className="h-4 w-4 text-accent-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">Arena360</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 Arena360. En premium upplevelse för evenemangsentusiaster.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;