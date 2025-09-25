import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useParams, useNavigate } from 'react-router-dom';
import { usePlace, Place } from '@/hooks/usePlace';
import Panorama360 from './Panorama360';

const PlaceDetail: React.FC = () => {
  const { arenaId, sectionId, placeId } = useParams();
  const navigate = useNavigate();

  const { data: place, isLoading, error } = usePlace(placeId!);

  const handleBack = () => {
    navigate(`/arena/${arenaId}/section/${sectionId}`);
  };

  const handleClose = () => {
    handleBack();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Laddar 360° vy...</p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Kunde inte ladda platsen</p>
          <Button onClick={handleBack} variant="outline">
            Tillbaka
          </Button>
        </div>
      </div>
    );
  }

  // Always show Panorama360 component, let it handle empty URLs

  return (
    <Panorama360
      imageUrl={place.panorama_url || ''}
      title={place.namn || 'Plats'}
      description="360° vy från denna plats"
      onClose={handleClose}
    />
  );
};

export default PlaceDetail;