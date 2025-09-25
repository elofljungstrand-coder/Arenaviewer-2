import React from 'react';
import { ArrowLeft, MapPin, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePlaces } from '@/hooks/usePlaces';
import { useSection } from '@/hooks/useSection';
import { useParams, useNavigate } from 'react-router-dom';

const SectionDetail: React.FC = () => {
  const { arenaId, sectionId } = useParams();
  const navigate = useNavigate();
  const { data: places, isLoading: placesLoading, error: placesError } = usePlaces(sectionId!);
  const { data: section, isLoading: sectionLoading, error: sectionError } = useSection(sectionId!);

  const isLoading = placesLoading || sectionLoading;
  const error = placesError || sectionError;

  const handleBack = () => {
    navigate(`/arena/${arenaId}`);
  };

  const handlePlaceClick = (placeId: number) => {
    navigate(`/arena/${arenaId}/section/${sectionId}/place/${placeId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Laddar platser...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Kunde inte ladda platser</p>
          <Button onClick={handleBack} variant="outline">
            Tillbaka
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
              Tillbaka till Arena
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{section?.namn || 'Sektion'}</h1>
              <p className="text-muted-foreground">{section?.beskrivning || 'Välj en plats för att se 360° vy'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Layout Image */}
      {section?.layout_url && (
        <div className="container mx-auto px-4 py-6">
          <Card className="overflow-hidden border-border/50">
            <CardContent className="p-0">
              <img
                src={section.layout_url}
                alt={`Layout för ${section.namn}`}
                className="w-full h-auto object-contain max-h-96"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </CardContent>
          </Card>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold text-foreground mb-6">Platser i denna sektion</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {places?.map((place) => (
            <Card 
              key={place.id}
              className="cursor-pointer hover:shadow-glow transition-all duration-300 hover:-translate-y-1 card-gradient border-border/50"
              onClick={() => handlePlaceClick(place.id)}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  {place.namn}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button size="sm" variant="outline" className="w-full hover:bg-accent hover:text-accent-foreground">
                  <Eye className="h-4 w-4 mr-2" />
                  Visa 360° Vy
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {places?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Inga platser tillgängliga
            </h3>
            <p className="text-muted-foreground">
              Det finns inga platser registrerade för denna sektion än.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionDetail;