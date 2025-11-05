/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';

export interface Hotel {
  id: string;
  name: string;
  lat: number;
  lon: number;
  address?: string;
  phone?: string;
  website?: string;
  email?: string;
  stars?: number;
  rooms?: number;
  openingHours?: string;
  wheelchairAccessible?: boolean;
  wifi?: boolean;
  parking?: boolean;
  swimmingPool?: boolean;
  restaurant?: boolean;
  bar?: boolean;
  images?: string[];
}

export interface OSMNode {
  id: string;
  lat: number;
  lon: number;
  tags: Record<string, string>;
}

export interface OSMWay {
  id: string;
  nodeRefs: string[];
  tags: Record<string, string>;
}

export interface OSMData {
  nodes: Record<string, OSMNode>;
  ways: OSMWay[];
  relations: any[];
}

class OSMApiService {
  private readonly OVERPASS_API = 'https://overpass-api.de/api/interpreter';
  async fetchChennaiHotels(): Promise<Hotel[]> {
    try {
      const query = `
        [out:json][timeout:60];
        (
          node["tourism"="hotel"](12.8,80.0,13.3,80.6);
          way["tourism"="hotel"](12.8,80.0,13.3,80.6);
          relation["tourism"="hotel"](12.8,80.0,13.3,80.6);
        );
        out center body;
      `;

      const response = await axios.post(this.OVERPASS_API, query, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const elements = response.data.elements;
      const hotels: Hotel[] = [];

      elements.forEach((element: any) => {
        const hotel = this.parseHotelElement(element);
        if (hotel) {
          hotels.push(hotel);
        }
      });

      return hotels;
    } catch (error) {
      console.error('Error fetching hotels from OSM:', error);
      throw new Error('Failed to fetch hotel data from OpenStreetMap');
    }
  }

  private parseHotelElement(element: any): Hotel | null {
    const tags = element.tags || {};
    
    // Only process if it has a name
    if (!tags.name) {
      return null;
    }

    let lat: number;
    let lon: number;

    if (element.type === 'node') {
      lat = element.lat;
      lon = element.lon;
    } else if (element.type === 'way' || element.type === 'relation') {
      if (element.center) {
        lat = element.center.lat;
        lon = element.center.lon;
      } else {
        return null; // Skip if no center coordinates
      }
    } else {
      return null;
    }

    const hotel: Hotel = {
      id: element.id.toString(),
      name: tags.name,
      lat,
      lon,
      address: this.buildAddress(tags),
      phone: tags.phone || tags['contact:phone'],
      website: tags.website || tags['contact:website'],
      email: tags.email || tags['contact:email'],
      stars: this.parseStars(tags.stars),
      rooms: tags.rooms ? parseInt(tags.rooms) : undefined,
      openingHours: tags.opening_hours,
      wheelchairAccessible: this.parseBoolean(tags.wheelchair),
      wifi: this.parseBoolean(tags.internet_access || tags.wifi),
      parking: this.parseBoolean(tags.parking),
      swimmingPool: this.parseBoolean(tags.swimming_pool),
      restaurant: this.parseBoolean(tags.restaurant),
      bar: this.parseBoolean(tags.bar),
    };

    return hotel;
  }

  private buildAddress(tags: Record<string, string>): string {
    const parts = [];
    
    if (tags['addr:housenumber']) parts.push(tags['addr:housenumber']);
    if (tags['addr:street']) parts.push(tags['addr:street']);
    if (tags['addr:neighbourhood']) parts.push(tags['addr:neighbourhood']);
    if (tags['addr:suburb']) parts.push(tags['addr:suburb']);
    if (tags['addr:city']) parts.push(tags['addr:city']);
    if (tags['addr:postcode']) parts.push(tags['addr:postcode']);

    return parts.join(', ');
  }

  private parseStars(stars?: string): number | undefined {
    if (!stars) return undefined;
    
    const match = stars.match(/(\d+)/);
    if (match) {
      return parseInt(match[1]);
    }
    
    return undefined;
  }

  private parseBoolean(value?: string): boolean | undefined {
    if (!value) return undefined;
    
    const lowerValue = value.toLowerCase();
    if (lowerValue === 'yes' || lowerValue === 'true' || lowerValue === '1') {
      return true;
    } else if (lowerValue === 'no' || lowerValue === 'false' || lowerValue === '0') {
      return false;
    }
    
    return undefined;
  }

  getSampleHotels(): Hotel[] {
    return [
      {
        id: '1',
        name: 'Taj Coromandel Chennai',
        lat: 13.0604,
        lon: 80.2496,
        address: '37, Mahatma Gandhi Road, Nungambakkam, Chennai',
        phone: '+91-44-6600-2827',
        website: 'https://www.tajhotels.com',
        stars: 5,
        rooms: 212,
        wifi: true,
        parking: true,
        swimmingPool: true,
        restaurant: true,
        bar: true,
        wheelchairAccessible: true,
      },
      {
        id: '2',
        name: 'ITC Grand Chola',
        lat: 13.0067,
        lon: 80.2206,
        address: '63, Anna Salai, Guindy, Chennai',
        phone: '+91-44-2220-0000',
        website: 'https://www.itchotels.com',
        stars: 5,
        rooms: 600,
        wifi: true,
        parking: true,
        swimmingPool: true,
        restaurant: true,
        bar: true,
        wheelchairAccessible: true,
      },
      {
        id: '3',
        name: 'The Leela Palace Chennai',
        lat: 13.0109,
        lon: 80.2354,
        address: 'Adyar Seaface, MRC Nagar, Chennai',
        phone: '+91-44-3366-1234',
        website: 'https://www.theleela.com',
        stars: 5,
        rooms: 326,
        wifi: true,
        parking: true,
        swimmingPool: true,
        restaurant: true,
        bar: true,
        wheelchairAccessible: true,
      },
      {
        id: '4',
        name: 'Radisson Blu Hotel Chennai',
        lat: 12.9915,
        lon: 80.2483,
        address: '531, Gandhi Irwin Road, Egmore, Chennai',
        phone: '+91-44-6660-6660',
        website: 'https://www.radissonhotels.com',
        stars: 4,
        rooms: 101,
        wifi: true,
        parking: true,
        swimmingPool: true,
        restaurant: true,
        bar: true,
        wheelchairAccessible: true,
      },
      {
        id: '5',
        name: 'Hyatt Regency Chennai',
        lat: 13.0166,
        lon: 80.2533,
        address: '365, Anna Salai, Teynampet, Chennai',
        phone: '+91-44-6100-1234',
        website: 'https://www.hyatt.com',
        stars: 5,
        rooms: 327,
        wifi: true,
        parking: true,
        swimmingPool: true,
        restaurant: true,
        bar: true,
        wheelchairAccessible: true,
      },
    ];
  }
}

export const osmApiService = new OSMApiService();