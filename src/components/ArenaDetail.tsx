import React from 'react';
import { ArrowLeft, MapPin, Eye, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useParams, useNavigate } from 'react-router-dom';
import { useArena } from '@/hooks/useArena';
import { useSections } from '@/hooks/useSections';

const ArenaDetail: React.FC = () => {
  const { arenaId } = useParams();
  const navigate = useNavigate();
  const { data: arena, isLoading: arenaLoading, error: arenaError } = useArena(arenaId!);
  const { data: sections, isLoading: sectionsLoading, error: sectionsError } = useSections(arenaId!);

  const handleBack = () => {
    navigate('/');
  };

  const handleSectionClick = (sectionId: number) => {
    navigate(`/arena/${arenaId}/section/${sectionId}`);
  };

  if (arenaLoading || sectionsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Laddar arena...</p>
        </div>
      </div>
    );
  }

  if (arenaError || sectionsError || !arena) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Kunde inte ladda arena</p>
          <Button onClick={handleBack} variant="outline">
            Tillbaka till start
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleBack}
              className="hover:bg-secondary"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Tillbaka
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{arena.namn}</h1>
              <p className="text-muted-foreground">{arena.beskrivning}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-card card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  Interaktiv Arenakarta
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Klicka på markerade sektioner för att se 360° vyer
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={arena.layout_url || '/placeholder.svg'} 
                    alt={`${arena.namn} karta`}
                    className="w-full h-96 object-cover"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sections List */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Info className="h-5 w-5 text-accent" />
              Tillgängliga Sektioner
            </h2>
            
            {sections?.map((section) => (
              <Card 
                key={section.id} 
                className="cursor-pointer hover:shadow-glow transition-all duration-300 hover:-translate-y-1 card-gradient border-border/50"
                onClick={() => handleSectionClick(section.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{section.namn}</h3>
                  </div>
                  
                  {section.beskrivning && (
                    <p className="text-sm text-muted-foreground mb-3">
                      {section.beskrivning}
                    </p>
                  )}
                  <Button size="sm" variant="outline" className="w-full hover:bg-accent hover:text-accent-foreground">
                    <Eye className="h-4 w-4 mr-2" />
                    Visa Platser
                  </Button>
                </CardContent>
              </Card>
            ))}

            {(!sections || sections.length === 0) && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                  <Info className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Inga sektioner tillgängliga
                </h3>
                <p className="text-muted-foreground">
                  Det finns inga sektioner registrerade för denna arena än.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ArenaDetail;