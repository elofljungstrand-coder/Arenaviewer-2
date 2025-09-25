import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Panorama360Props {
  imageUrl: string;
  title: string;
  description?: string;
  onClose: () => void;
}

declare global {
  interface Window {
    pannellum: any;
  }
}

const Panorama360: React.FC<Panorama360Props> = ({ imageUrl, title, description, onClose }) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const viewerInstance = useRef<any>(null);
  const [panoramaLoaded, setPanoramaLoaded] = useState(false);
  const [panoramaError, setPanoramaError] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    
    const initializePanorama = async () => {
      if (!imageUrl || !imageUrl.trim()) {
        setShowFallback(true);
        return;
      }

      setPanoramaLoaded(false);
      setPanoramaError(false);
      setShowFallback(false);
      
      // Always try to load Pannellum first
      const existingScript = document.querySelector('script[src*="pannellum"]');
      const existingLink = document.querySelector('link[href*="pannellum"]');
      
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';
        script.async = true;
        
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';
        
        document.head.appendChild(link);
        document.body.appendChild(script);

        script.onload = () => {
          if (mounted) initializeViewer();
        };
        
        script.onerror = () => {
          if (mounted) {
            setPanoramaError(true);
            setShowFallback(true);
          }
        };
      } else {
        // Pannellum already loaded
        initializeViewer();
      }
    };

    const initializeViewer = () => {
      if (!mounted || !window.pannellum || !viewerRef.current) {
        setShowFallback(true);
        return;
      }

      try {
        // Clear the div first
        if (viewerRef.current) {
          viewerRef.current.innerHTML = '';
        }

        viewerInstance.current = window.pannellum.viewer(viewerRef.current, {
          type: 'equirectangular',
          panorama: imageUrl,
          autoLoad: true,
          autoRotate: -2,
          compass: true,
          showZoomCtrl: true,
          keyboardZoom: true,
          mouseZoom: true,
          showFullscreenCtrl: false,
          showControls: true,
          hfov: 110,
          minHfov: 50,
          maxHfov: 120,
          pitch: 0,
          yaw: 0,
          onLoad: () => {
            if (mounted) {
              setPanoramaLoaded(true);
              setShowFallback(false);
            }
          },
          onError: () => {
            if (mounted) {
              setPanoramaError(true);
              setShowFallback(true);
            }
          }
        });
      } catch (error) {
        console.error('Error initializing pannellum:', error);
        if (mounted) {
          setPanoramaError(true);
          setShowFallback(true);
        }
      }
    };

    initializePanorama();

    return () => {
      mounted = false;
      if (viewerInstance.current) {
        try {
          viewerInstance.current.destroy();
          viewerInstance.current = null;
        } catch (e) {
          console.log('Error destroying viewer:', e);
        }
      }
    };
  }, [imageUrl]);

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm animate-fade-in">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
            {description && (
              <p className="text-muted-foreground mt-1">{description}</p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-secondary"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 relative">
          {/* Loading state - only show when not loaded and no fallback yet */}
          {!panoramaLoaded && !showFallback && (
            <div className="absolute inset-0 flex items-center justify-center bg-card">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full animate-pulse"></div>
                <p className="text-muted-foreground">Laddar panorama...</p>
              </div>
            </div>
          )}

          {/* Pannellum viewer */}
          <div 
            ref={viewerRef} 
            id="panorama"
            className="w-full h-full"
            style={{ 
              minHeight: '400px',
              display: panoramaLoaded ? 'block' : 'none'
            }}
          />

          {/* Fallback image or error */}
          {showFallback && (
            <div className="w-full h-full bg-muted overflow-hidden relative flex items-center justify-center p-4">
              {imageUrl && imageUrl.trim() ? (
                <>
                  <img 
                    src={imageUrl} 
                    alt={title}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                    draggable={false}
                    onError={() => {
                      // If img also fails, show error message
                    }}
                  />
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <p className="text-sm text-muted-foreground">
                      {panoramaError ? 'Panorama misslyckades - visar som vanlig bild' : 'Visar som vanlig bild'}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-muted/40 rounded-full flex items-center justify-center">
                    <X className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Ingen 360-vy tillgänglig</h3>
                  <p className="text-muted-foreground">Ingen bild hittades för denna plats</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Controls hint - only show for successful panorama */}
        {panoramaLoaded && !showFallback && (
          <div className="p-4 bg-card/50 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              Drag för att titta runt • Skrolla för att zooma • Tryck på kompass-ikonen för att återställa vy
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Panorama360;