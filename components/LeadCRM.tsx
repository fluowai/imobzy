import React, { useState, useEffect } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
  DropAnimation
} from '@dnd-kit/core';
import { 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { LeadStatus, Lead } from '../types';
import { getLeads, updateLead } from '../services/leadService';

// --- Types ---

interface LeadCardType {
  id: string;
  name: string;
  property: string;
  value: string;
  timeInStage: string;
  priority: 'low' | 'med' | 'high';
}

type PipelineState = Record<string, LeadCardType[]>;

// --- Components ---

interface LeadItemProps {
  lead: LeadCardType;
  isOverlay?: boolean;
}

const columnLabels: Record<string, string> = {
  [LeadStatus.NEW]: 'Novos Leads',
  [LeadStatus.QUALIFICATION]: 'Qualificação',
  [LeadStatus.VISIT]: 'Visita Agendada',
  [LeadStatus.PROPOSAL]: 'Proposta',
  [LeadStatus.CLOSED_WON]: 'Ganho / Vendido',
};

const LeadItem: React.FC<LeadItemProps> = ({ lead, isOverlay }) => {
  return (
    <div className={`bg-white p-4 rounded-xl shadow-sm border border-slate-200 group ${isOverlay ? 'shadow-xl rotate-2 cursor-grabbing' : 'cursor-grab hover:shadow-md transition-shadow'}`}>
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
          lead.priority === 'high' ? 'bg-red-100 text-red-700' : lead.priority === 'med' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
        }`}>
          {lead.priority}
        </span>
        <span className="text-[10px] text-slate-400 font-medium">⏳ {lead.timeInStage}</span>
      </div>
      <h5 className="font-bold text-slate-800 mb-1 group-hover:text-primary transition-colors">{lead.name}</h5>
      <p className="text-xs text-slate-500 mb-3">{lead.property}</p>
      <div className="flex items-center justify-between mt-auto pt-3 border-t">
        <span className="text-sm font-bold text-emerald-600">{lead.value}</span>
        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 border border-white">
          {lead.name.charAt(0)}
        </div>
      </div>
    </div>
  );
};

const SortableLeadItem: React.FC<LeadItemProps> = (props) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: props.lead.id, data: { ...props.lead } });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <LeadItem {...props} />
    </div>
  );
};

const KanbanColumn: React.FC<{ id: string; items: LeadCardType[] }> = ({ id, items }) => {
  const { setNodeRef } = useSortable({ 
    id: id,
    data: { 
        type: 'Column',
        accepts: ['item']
    },
    disabled: true
  });

  return (
    <div ref={setNodeRef} className="flex-shrink-0 w-80 flex flex-col gap-4">
      <div className="flex items-center justify-between px-2">
        <h4 className="font-bold text-slate-700">{columnLabels[id]}</h4>
        <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded-full">{items.length}</span>
      </div>
      <div className="flex-1 bg-slate-100/50 rounded-2xl p-3 border-2 border-dashed border-slate-200 overflow-y-auto space-y-3 min-h-[150px]">
        <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((lead) => (
            <SortableLeadItem key={lead.id} lead={lead} />
          ))}
        </SortableContext>
        <button className="w-full py-2 text-sm text-slate-400 font-medium border-2 border-dashed border-slate-200 rounded-xl hover:bg-white hover:text-primary transition-all">
          + Adicionar
        </button>
      </div>
    </div>
  );
};

export const LeadCRM: React.FC = () => {
  const [pipeline, setPipeline] = useState<PipelineState>({});
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    try {
      const leads = await getLeads();
      const newPipeline: PipelineState = {
        [LeadStatus.NEW]: [],
        [LeadStatus.QUALIFICATION]: [],
        [LeadStatus.VISIT]: [],
        [LeadStatus.PROPOSAL]: [],
        [LeadStatus.CLOSED_WON]: [],
      };

      leads.forEach(lead => {
        const mapped: LeadCardType = {
          id: lead.id,
          name: lead.name,
          property: lead.source_detail || 'Não especificado',
          value: 'R$ ---', // Preço poderia vir de interested_property
          timeInStage: 'Recente',
          priority: lead.status === LeadStatus.NEW ? 'high' : 'med'
        };
        if (newPipeline[lead.status]) {
          newPipeline[lead.status].push(mapped);
        }
      });

      setPipeline(newPipeline);
    } catch (error) {
      console.error('Error fetching leads for CRM:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const findContainer = (id: string): string | undefined => {
    if (id in pipeline) return id;
    return Object.keys(pipeline).find((key) => 
      pipeline[key].find((item) => item.id === id)
    );
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    const overId = over?.id;
    if (!overId || active.id === overId) return;

    const activeContainer = findContainer(active.id as string);
    const overContainer = findContainer(overId as string);

    if (!activeContainer || !overContainer || activeContainer === overContainer) return;

    setPipeline((prev) => {
      const activeItems = prev[activeContainer];
      const overItems = prev[overContainer];
      const activeIndex = activeItems.findIndex((item) => item.id === active.id);
      const overIndex = overItems.findIndex((item) => item.id === overId);

      let newIndex;
      if (overId in prev) {
        newIndex = overItems.length + 1;
      } else {
        const isBelowOverItem = over && active.rect.current.translated && 
                               active.rect.current.translated.top > over.rect.top + over.rect.height;
        newIndex = overIndex >= 0 ? overIndex + (isBelowOverItem ? 1 : 0) : overItems.length + 1;
      }

      return {
        ...prev,
        [activeContainer]: activeItems.filter((item) => item.id !== active.id),
        [overContainer]: [
          ...overItems.slice(0, newIndex),
          activeItems[activeIndex],
          ...overItems.slice(newIndex)
        ],
      };
    });
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    const overId = over?.id;
    
    if (overId) {
      const overContainer = findContainer(overId as string);
      if (overContainer && overContainer in LeadStatus) {
        try {
          await updateLead(active.id as string, { status: overContainer as LeadStatus });
          console.log(`✅ Lead ${active.id} moved to ${overContainer}`);
        } catch (error) {
          console.error('Error updating lead status:', error);
          fetchLeads(); // Revert on error
        }
      }
    }
    setActiveId(null);
  };

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({ styles: { active: { opacity: '0.5' } } }),
  };

  const activeItem = activeId ? (Object.values(pipeline).flat() as LeadCardType[]).find(item => item.id === activeId) : null;

  if (loading) return <div className="h-full flex items-center justify-center">Carregando CRM...</div>;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="h-full flex flex-col gap-6">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border">
          <div className="flex gap-4">
            <input type="text" placeholder="Filtrar leads..." className="border rounded-lg px-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20" />
            <select className="border rounded-lg px-4 py-2 text-sm bg-white">
              <option>Todos os Corretores</option>
              <option>Somente Meus Leads</option>
            </select>
          </div>
          <button className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">+ Novo Lead</button>
        </div>

        <div className="flex-1 flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-200">
          {Object.values(LeadStatus).filter(s => s !== LeadStatus.CLOSED_LOST).map((status) => (
            <KanbanColumn key={status} id={status} items={pipeline[status] || []} />
          ))}
        </div>

        <DragOverlay dropAnimation={dropAnimation}>
          {activeItem ? <LeadItem lead={activeItem} isOverlay /> : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
};
