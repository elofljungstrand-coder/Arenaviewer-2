export interface Arena {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  mapImage: string;
  sections: Section[];
}

export interface Section {
  id: string;
  name: string;
  x: number; // Position on map (percentage)
  y: number; // Position on map (percentage)
  panoramaImage: string;
  description?: string;
  price?: string;
  rating?: number; // 1-5 rating
}

// Mock data for demonstration
export const mockArenas: Arena[] = [
  {
    id: "1",
    name: "Tele2 Arena",
    description: "Stockholms moderna fotbollsarena med plats för 30,000 åskådare. Hemmaplan för Hammarby IF.",
    thumbnail: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=500&h=300&fit=crop",
    mapImage: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800&h=600&fit=crop",
    sections: [
      {
        id: "s1",
        name: "Södra Långsidan",
        x: 50,
        y: 75,
        panoramaImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop",
        description: "Fantastisk utsikt över hela planen"
      },
      {
        id: "s2", 
        name: "Norra Kurvan",
        x: 50,
        y: 25,
        panoramaImage: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=1200&h=600&fit=crop",
        description: "Supportrarna hemmaområde"
      },
      {
        id: "s3",
        name: "VIP Lounge",
        x: 25,
        y: 50,
        panoramaImage: "https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=1200&h=600&fit=crop",
        description: "Exklusiv upplevelse med premium service"
      }
    ]
  },
  {
    id: "2", 
    name: "Friends Arena",
    description: "Sveriges nationalstadion i Solna. Värd för stora fotbollsmatcher och konserter.",
    thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&h=300&fit=crop",
    mapImage: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop",
    sections: [
      {
        id: "s4",
        name: "Mittläktaren",
        x: 50,
        y: 50,
        panoramaImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop",
        description: "Perfekt vy av hela arenan"
      },
      {
        id: "s5",
        name: "Västra Ståplats", 
        x: 15,
        y: 50,
        panoramaImage: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=1200&h=600&fit=crop",
        description: "Energisk atmosfär nära spelarna"
      }
    ]
  },
  {
    id: "3",
    name: "Husqvarna Garden",
    description: "Hemmaarenan för HV71 i Jönköping. Moderna ishockeyarena med plats för 7,038 åskådare.",
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop",
    mapImage: "/src/assets/husqvarna-garden-map.png",
    sections: [
      {
        id: "s6",
        name: "Sektion B",
        x: 15,
        y: 35,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Sittplats på kortsidan",
        price: "Från 250 kr",
        rating: 4
      },
      {
        id: "s7",
        name: "Sektion C",
        x: 25,
        y: 15,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Långsida övre",
        price: "Från 180 kr",
        rating: 3
      },
      {
        id: "s8",
        name: "Sektion D",
        x: 40,
        y: 15,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Mittsektion övre",
        price: "Från 220 kr",
        rating: 4
      },
      {
        id: "s9",
        name: "Sektion E",
        x: 50,
        y: 15,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Centrum övre",
        price: "Från 280 kr",
        rating: 5
      },
      {
        id: "s10",
        name: "Sektion F",
        x: 60,
        y: 15,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Mittsektion övre",
        price: "Från 220 kr",
        rating: 4
      },
      {
        id: "s11",
        name: "Sektion G",
        x: 75,
        y: 15,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Långsida övre",
        price: "Från 180 kr",
        rating: 3
      },
      {
        id: "s12",
        name: "Sektion H",
        x: 85,
        y: 35,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Sittplats på kortsidan",
        price: "Från 250 kr",
        rating: 4
      },
      {
        id: "s13",
        name: "Sektion J",
        x: 85,
        y: 65,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Sittplats på kortsidan",
        price: "Från 250 kr",
        rating: 4
      },
      {
        id: "s14",
        name: "Sektion K",
        x: 75,
        y: 85,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Långsida nedre",
        price: "Från 200 kr",
        rating: 4
      },
      {
        id: "s15",
        name: "Sektion L",
        x: 60,
        y: 85,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Mittsektion nedre",
        price: "Från 240 kr",
        rating: 4
      },
      {
        id: "s16",
        name: "Sektion M",
        x: 40,
        y: 85,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Mittsektion nedre",
        price: "Från 240 kr",
        rating: 4
      },
      {
        id: "s17",
        name: "Sektion N",
        x: 25,
        y: 85,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Långsida nedre",
        price: "Från 200 kr",
        rating: 4
      },
      {
        id: "s18",
        name: "Sektion O",
        x: 90,
        y: 50,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Sidosektion",
        price: "Från 160 kr",
        rating: 3
      },
      {
        id: "s19",
        name: "Sektion P",
        x: 90,
        y: 25,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Sidosektion",
        price: "Från 160 kr",
        rating: 3
      },
      {
        id: "s20",
        name: "Ståplats",
        x: 8,
        y: 50,
        panoramaImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        description: "Ståplats - bästa atmosfären!",
        price: "Från 120 kr",
        rating: 5
      }
    ]
  }
];