import React, { useState } from 'react';
import { PropertySelector } from './PropertySelector';
import { AIContentGenerator } from './AIContentGenerator';
import { LandingPagePreview } from '../LandingPage/LandingPagePreview';
import { LandingPagesManager } from '../LandingPage/LandingPagesManager';
import { Property } from '../../services/mockPropertyService';
import { LandingPageContent } from '../../services/aiLandingPageService';
import { createLandingPage, toggleLandingPagePublish } from '../../services/landingPageDatabaseService';

type Step = 'select' | 'generate' | 'preview';
type Tab = 'create' | 'manage';

export function LandingPageBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>('create');
  const [currentStep, setCurrentStep] = useState<Step>('select');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [generatedContent, setGeneratedContent] = useState<LandingPageContent | null>(null);
  const [savedLandingPageId, setSavedLandingPageId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
    setCurrentStep('generate');
  };

  const handleContentGenerated = async (content: LandingPageContent) => {
    setGeneratedContent(content);
    setCurrentStep('preview');
    
    // Auto-save to database
    if (selectedProperty) {
      try {
        setIsSaving(true);
        
        // Check if property_id is a valid UUID (not mock data)
        const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(selectedProperty.id);
        
        const landingPage = await createLandingPage({
          // Only include property_id if it's a valid UUID
          ...(isValidUUID ? { property_id: selectedProperty.id } : {}),
          title: content.hero.headline,
          slug: generateSlug(content.hero.headline),
          content: {
            hero: content.hero,
            description: content.description,
            features: content.features,
            benefits: content.benefits,
            callToAction: content.callToAction,
          },
          seo_title: content.seo.title,
          seo_description: content.seo.description,
          seo_keywords: content.seo.keywords,
          image_urls: selectedProperty.images,
          property_price: selectedProperty.price,
          property_area: selectedProperty.area,
          property_area_unit: selectedProperty.areaUnit,
          property_type: selectedProperty.type?.toUpperCase() || 'URBAN',
          property_city: selectedProperty.location.city,
          property_state: selectedProperty.location.state,
          is_published: false,
        });
        
        if (landingPage) {
          setSavedLandingPageId(landingPage.id);
          console.log('✅ Landing page saved to database:', landingPage.id);
        }
      } catch (error) {
        console.error('Error saving landing page:', error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handlePublish = async () => {
    if (!savedLandingPageId) {
      alert('Landing page não foi salva ainda. Tente novamente.');
      return;
    }

    try {
      setIsPublishing(true);
      const updated = await toggleLandingPagePublish(savedLandingPageId);
      
      if (updated) {
        alert(updated.is_published 
          ? '🎉 Landing page publicada com sucesso!\n\nURL: /lp/' + generateSlug(updated.title)
          : 'Landing page despublicada.'
        );
      }
    } catch (error) {
      console.error('Error publishing landing page:', error);
      alert('Erro ao publicar landing page. Tente novamente.');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleBack = () => {
    setCurrentStep('select');
    setSelectedProperty(null);
    setGeneratedContent(null);
    setSavedLandingPageId(null);
  };

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  // Mock rural data for demonstration
  const getMockRuralData = (property: Property) => {
    if (property.category !== 'RURAL') return null;
    
    return {
      area_total: `${property.area} ${property.areaUnit}`,
      soil_type: 'Latossolo Vermelho',
      topography: 'Plana a suavemente ondulada',
      water_resources: ['Rio perene', '3 nascentes', 'Açude 5 hectares'],
      car_number: 'GO-1234567-ABCD1234',
      improvements: ['Casa sede 200m²', 'Galpão 500m²', 'Curral'],
      pasture: {
        formed: '300 hectares',
        native: '50 hectares',
        type: 'Brachiaria Brizantha'
      },
      agriculture: ['Soja', 'Milho'],
      livestock_capacity: '800 cabeças',
      access: {
        road_type: 'Asfalto',
        distance_city: '15 km',
        distance_highway: '5 km'
      },
      electricity: true,
      documentation: 'Completa e regularizada'
    };
  };

  // Mock videos for demonstration
  const getMockVideos = (property: Property) => {
    return [
      {
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        title: `Tour Virtual - ${property.title}`,
        thumbnail: property.images[0],
      },
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Tabs Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setActiveTab('create');
                  handleBack();
                }}
                className={`px-6 py-3 font-bold rounded-lg transition-all ${
                  activeTab === 'create'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                ✨ Criar Landing Page
              </button>
              <button
                onClick={() => setActiveTab('manage')}
                className={`px-6 py-3 font-bold rounded-lg transition-all ${
                  activeTab === 'manage'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                📊 Minhas Landing Pages
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'create' ? (
        <>
          {currentStep === 'select' && (
            <div className="p-8">
              <PropertySelector onSelectProperty={handleSelectProperty} />
            </div>
          )}

          {currentStep === 'generate' && selectedProperty && (
            <div className="p-8">
              <AIContentGenerator
                property={selectedProperty}
                onContentGenerated={handleContentGenerated}
                onBack={handleBack}
              />
            </div>
          )}

          {currentStep === 'preview' && selectedProperty && generatedContent && (
            <LandingPagePreview
              property={selectedProperty}
              content={generatedContent}
              videos={getMockVideos(selectedProperty)}
              ruralData={getMockRuralData(selectedProperty)}
              onBack={handleBack}
              onPublish={handlePublish}
              isSaving={isSaving}
              isPublishing={isPublishing}
              savedId={savedLandingPageId}
            />
          )}
        </>
      ) : (
        <LandingPagesManager />
      )}
    </div>
  );
}
