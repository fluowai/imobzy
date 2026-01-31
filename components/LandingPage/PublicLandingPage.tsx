import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  getLandingPageBySlug, 
  trackLandingPageView, 
  trackLandingPageEvent,
  LandingPage 
} from '../../services/landingPageDatabaseService';
import { getPropertyById } from '../../services/propertyService';
import { LandingPagePreview } from './LandingPagePreview';
import { Property as MockProperty } from '../../services/mockPropertyService';

export const PublicLandingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [landingPage, setLandingPage] = useState<LandingPage | null>(null);
  const [propertyData, setPropertyData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLandingPage = async () => {
      if (!slug) return;
      
      try {
        setLoading(true);
        const data = await getLandingPageBySlug(slug);
        
        if (data) {
          setLandingPage(data);
          
          // Fetch real property if property_id exists
          if (data.property_id) {
            const prop = await getPropertyById(data.property_id);
            if (prop) {
              setPropertyData(prop);
            }
          }
          
          // Track view
          trackLandingPageView(data.id).catch(err => console.error('Error tracking view:', err));
          
          // Setup scroll tracking
          setupAnalytics(data.id);
        } else {
          setError('Landing page não encontrada ou não está publicada.');
        }
      } catch (err) {
        console.error('Error fetching landing page:', err);
        setError('Ocorreu um erro ao carregar a página.');
      } finally {
        setLoading(false);
      }
    };

    fetchLandingPage();

    return () => {
      // Cleanup observers if any
    };
  }, [slug]);

  const setupAnalytics = (lpId: string) => {
    // 1. CTA Click Tracking
    const handleCtaClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        const btn = (target.tagName === 'BUTTON' ? target : target.closest('button')) as HTMLButtonElement;
        trackLandingPageEvent(lpId, 'CLICK_CTA', {
          elementId: btn.id || btn.innerText,
          text: btn.innerText
        });
      }
    };

    document.addEventListener('click', handleCtaClick);

    // 2. Scroll Depth Tracking
    let scrollDepths = new Set([25, 50, 75, 100]);
    const handleScroll = () => {
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const progress = Math.round(((scrollTop + winHeight) / docHeight) * 100);

      scrollDepths.forEach(depth => {
        if (progress >= depth) {
          trackLandingPageEvent(lpId, 'SCROLL', { scrollDepth: depth });
          scrollDepths.delete(depth);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);

    // 3. Time on Page (Heartbeat)
    const startTime = Date.now();
    const heartbeat = setInterval(() => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      trackLandingPageEvent(lpId, 'TIME', { timeSpentSeconds: timeSpent });
    }, 30000); // Every 30s

    return () => {
      document.removeEventListener('click', handleCtaClick);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(heartbeat);
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Carregando...</p>
        </div>
      </div>
    );
  }

  if (error || !landingPage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Ops! Página não encontrada</h1>
          <p className="text-slate-600 mb-8">{error || 'A landing page que você procura não existe ou foi removida.'}</p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
          >
            Voltar para o Início
          </button>
        </div>
      </div>
    );
  }

  // Map property data from snapshot or real property
  const mockProperty: MockProperty = {
    id: landingPage.property_id || 'preview',
    type: (landingPage.property_type || propertyData?.type)?.toLowerCase() === 'rural' ? 'rural' : 'urban',
    title: landingPage.title,
    description: landingPage.description_story || '',
    price: landingPage.property_price || propertyData?.price || 0,
    location: {
      city: landingPage.property_city || propertyData?.city || '',
      state: landingPage.property_state || propertyData?.state || '',
      neighborhood: propertyData?.neighborhood || '',
    },
    area: landingPage.property_area || propertyData?.total_area || 0,
    areaUnit: (landingPage.property_area_unit || propertyData?.area_unit) === 'hectares' ? 'hectares' : 'm²',
    category: (landingPage.property_type || propertyData?.type) === 'RURAL' ? 'RURAL' : 'RESIDENCIAL',
    images: landingPage.image_urls && landingPage.image_urls.length > 0 
      ? landingPage.image_urls 
      : propertyData?.images || [], // Fallback to property images
    features: propertyData?.features || [],
    highlights: landingPage.benefits || [],
  };

  return (
    <div className="public-landing-page">
      <LandingPagePreview 
        property={mockProperty}
        content={landingPage.content}
        onBack={() => navigate(-1)}
        onPublish={() => {}} // No publish action in public view
        savedId={landingPage.id}
        tenantId={landingPage.tenant_id}
        isPublishing={false}
        isSaving={false}
      />
      {/* 
          Override styles to hide the header bar that belongs to the editor 
          In a production app, LandingPagePreview should be split into 
          UI components and Editor wrapper
      */}
      <style>{`
        .fixed.top-0.left-0.right-0.z-50.bg-white.border-b.shadow-sm {
          display: none !important;
        }
        .pt-20 {
          padding-top: 0 !important;
        }
      `}</style>
    </div>
  );
};
