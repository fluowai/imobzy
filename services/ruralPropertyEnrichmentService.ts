// Service for enriching rural property data using Brazilian Government APIs
import axios from 'axios';

// Types
export interface RuralPropertyData {
  car?: string;
  ccir?: string;
  itr?: string;
  isGeoreferenced?: boolean;
  coordinates?: {
    lat: number;
    lng: number;
  };
  polygon?: Array<{ lat: number; lng: number }>;
  area?: number;
  municipality?: string;
  state?: string;
  owner?: string;
}

export interface EnrichmentResult {
  success: boolean;
  data?: Partial<RuralPropertyData>;
  errors?: string[];
  source?: string;
}

/**
 * Rural Property Enrichment Service
 * Integrates with Brazilian Government APIs to automatically fetch property data
 */
class RuralPropertyEnrichmentService {
  private sicarBaseUrl = 'https://www.car.gov.br/publico/imoveis';
  private sncrBaseUrl = 'https://conectagov.estaleiro.serpro.gov.br/api';
  
  /**
   * Geocode an address to coordinates using multiple providers
   */
  async geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
    try {
      // Try Google Geocoding API first (if API key is available)
      const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      
      if (googleApiKey) {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json`,
          {
            params: {
              address: `${address}, Brasil`,
              key: googleApiKey,
            },
          }
        );

        if (response.data.results && response.data.results.length > 0) {
          const location = response.data.results[0].geometry.location;
          return { lat: location.lat, lng: location.lng };
        }
      }

      // Fallback to Nominatim (OpenStreetMap)
      const nominatimResponse = await axios.get(
        'https://nominatim.openstreetmap.org/search',
        {
          params: {
            q: `${address}, Brasil`,
            format: 'json',
            limit: 1,
          },
          headers: {
            'User-Agent': 'Imobzy-Rural-Property-System',
          },
        }
      );

      if (nominatimResponse.data && nominatimResponse.data.length > 0) {
        return {
          lat: parseFloat(nominatimResponse.data[0].lat),
          lng: parseFloat(nominatimResponse.data[0].lon),
        };
      }

      return null;
    } catch (error) {
      console.error('Geocoding error:', error);
      return null;
    }
  }

  /**
   * Reverse geocode coordinates to address
   */
  async reverseGeocode(lat: number, lng: number): Promise<string | null> {
    try {
      const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      
      if (googleApiKey) {
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json`,
          {
            params: {
              latlng: `${lat},${lng}`,
              key: googleApiKey,
            },
          }
        );

        if (response.data.results && response.data.results.length > 0) {
          return response.data.results[0].formatted_address;
        }
      }

      // Fallback to Nominatim
      const nominatimResponse = await axios.get(
        'https://nominatim.openstreetmap.org/reverse',
        {
          params: {
            lat,
            lon: lng,
            format: 'json',
          },
          headers: {
            'User-Agent': 'Imobzy-Rural-Property-System',
          },
        }
      );

      if (nominatimResponse.data && nominatimResponse.data.display_name) {
        return nominatimResponse.data.display_name;
      }

      return null;
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return null;
    }
  }

  /**
   * Fetch CAR (Cadastro Ambiental Rural) data
   * Using SICAR public API
   */
  async fetchCARData(coordinates: { lat: number; lng: number }): Promise<EnrichmentResult> {
    try {
      // Note: This is a simplified example. The actual SICAR API requires authentication
      // and specific parameters. You'll need to register at https://www.gov.br/conecta
      
      const response = await axios.get(`${this.sicarBaseUrl}/consulta`, {
        params: {
          latitude: coordinates.lat,
          longitude: coordinates.lng,
        },
        timeout: 10000,
      });

      if (response.data && response.data.codigo) {
        return {
          success: true,
          data: {
            car: response.data.codigo,
            area: response.data.area,
            municipality: response.data.municipio,
            state: response.data.uf,
          },
          source: 'SICAR',
        };
      }

      return {
        success: false,
        errors: ['CAR não encontrado para estas coordenadas'],
      };
    } catch (error) {
      console.error('CAR fetch error:', error);
      return {
        success: false,
        errors: ['Erro ao consultar SICAR. Verifique sua conexão.'],
      };
    }
  }

  /**
   * Fetch CCIR (Certificado de Cadastro de Imóvel Rural) data
   * Using SNCR/INCRA API
   */
  async fetchCCIRData(cpfCnpj: string): Promise<EnrichmentResult> {
    try {
      // Note: This requires authentication with Gov.br
      // You'll need to implement OAuth2 flow for production use
      
      const response = await axios.get(`${this.sncrBaseUrl}/sncr/imovel`, {
        params: {
          cpfCnpj: cpfCnpj.replace(/\D/g, ''),
        },
        timeout: 10000,
      });

      if (response.data && response.data.ccir) {
        return {
          success: true,
          data: {
            ccir: response.data.ccir,
            area: response.data.areaTotal,
            municipality: response.data.municipio,
            state: response.data.uf,
            owner: response.data.titular,
          },
          source: 'SNCR/INCRA',
        };
      }

      return {
        success: false,
        errors: ['CCIR não encontrado para este CPF/CNPJ'],
      };
    } catch (error) {
      console.error('CCIR fetch error:', error);
      return {
        success: false,
        errors: ['Erro ao consultar SNCR. Verifique sua conexão.'],
      };
    }
  }

  /**
   * Fetch ITR (Imposto Territorial Rural) data
   * Using Infosimples NIRF API (requires paid subscription)
   */
  async fetchITRData(nirf: string): Promise<EnrichmentResult> {
    try {
      const infosimplesApiKey = import.meta.env.VITE_INFOSIMPLES_API_KEY;
      
      if (!infosimplesApiKey) {
        return {
          success: false,
          errors: ['API Key Infosimples não configurada'],
        };
      }

      const response = await axios.post(
        'https://api.infosimples.com/api/v2/consultas/receita-federal/nirf',
        {
          nirf: nirf,
          token: infosimplesApiKey,
        },
        {
          timeout: 15000,
        }
      );

      if (response.data && response.data.code === 200) {
        const data = response.data.data;
        return {
          success: true,
          data: {
            itr: nirf,
            area: data.area,
            municipality: data.municipio,
            state: data.uf,
            owner: data.titular,
          },
          source: 'Infosimples/NIRF',
        };
      }

      return {
        success: false,
        errors: ['ITR não encontrado ou pendente'],
      };
    } catch (error) {
      console.error('ITR fetch error:', error);
      return {
        success: false,
        errors: ['Erro ao consultar NIRF. Verifique sua assinatura Infosimples.'],
      };
    }
  }

  /**
   * Fetch property polygon from SIGEF (Sistema de Gestão Fundiária)
   */
  async fetchPropertyPolygon(
    coordinates: { lat: number; lng: number }
  ): Promise<Array<{ lat: number; lng: number }> | null> {
    try {
      // SIGEF requires authentication with digital certificate
      // This is a simplified example
      
      const response = await axios.get(
        'https://sigef.incra.gov.br/geo/parcelas',
        {
          params: {
            latitude: coordinates.lat,
            longitude: coordinates.lng,
            raio: 100, // 100 meters radius
          },
          timeout: 10000,
        }
      );

      if (response.data && response.data.features && response.data.features.length > 0) {
        const feature = response.data.features[0];
        const coords = feature.geometry.coordinates[0];
        
        return coords.map((coord: number[]) => ({
          lat: coord[1],
          lng: coord[0],
        }));
      }

      return null;
    } catch (error) {
      console.error('SIGEF polygon fetch error:', error);
      return null;
    }
  }

  /**
   * Enrich property data automatically
   * Main orchestration method
   */
  async enrichProperty(input: {
    address?: string;
    coordinates?: { lat: number; lng: number };
    cpfCnpj?: string;
    nirf?: string;
  }): Promise<RuralPropertyData> {
    const result: RuralPropertyData = {};
    const errors: string[] = [];

    try {
      // Step 1: Get coordinates
      let coords = input.coordinates;
      
      if (!coords && input.address) {
        coords = await this.geocodeAddress(input.address);
        if (!coords) {
          errors.push('Não foi possível geocodificar o endereço');
        }
      }

      if (coords) {
        result.coordinates = coords;

        // Step 2: Fetch CAR data
        const carResult = await this.fetchCARData(coords);
        if (carResult.success && carResult.data) {
          Object.assign(result, carResult.data);
        } else if (carResult.errors) {
          errors.push(...carResult.errors);
        }

        // Step 3: Fetch property polygon (georreferenciamento)
        const polygon = await this.fetchPropertyPolygon(coords);
        if (polygon) {
          result.polygon = polygon;
          result.isGeoreferenced = true;
        }
      }

      // Step 4: Fetch CCIR data (if CPF/CNPJ provided)
      if (input.cpfCnpj) {
        const ccirResult = await this.fetchCCIRData(input.cpfCnpj);
        if (ccirResult.success && ccirResult.data) {
          Object.assign(result, ccirResult.data);
        } else if (ccirResult.errors) {
          errors.push(...ccirResult.errors);
        }
      }

      // Step 5: Fetch ITR data (if NIRF provided)
      if (input.nirf) {
        const itrResult = await this.fetchITRData(input.nirf);
        if (itrResult.success && itrResult.data) {
          Object.assign(result, itrResult.data);
        } else if (itrResult.errors) {
          errors.push(...itrResult.errors);
        }
      }

      return result;
    } catch (error) {
      console.error('Property enrichment error:', error);
      throw new Error('Erro ao enriquecer dados da propriedade');
    }
  }
}

export const ruralPropertyEnrichmentService = new RuralPropertyEnrichmentService();
