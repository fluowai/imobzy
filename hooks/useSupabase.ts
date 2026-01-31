import { useState, useEffect } from 'react';
import { supabase, getCurrentTenantId, setCurrentTenantId } from '../services/supabase';

/**
 * Custom React Hooks for Supabase integration
 */

// Hook to manage tenant context
export const useTenant = () => {
  const [tenantId, setTenantIdState] = useState<string | null>(getCurrentTenantId());

  const updateTenantId = (id: string) => {
    setCurrentTenantId(id);
    setTenantIdState(id);
  };

  return {
    tenantId,
    setTenantId: updateTenantId,
  };
};

// Hook to fetch data with loading and error states
export const useSupabaseQuery = <T,>(
  queryFn: () => Promise<T>,
  dependencies: any[] = []
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await queryFn();
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err as Error);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await queryFn();
      setData(result);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
};

// Hook for real-time subscriptions
export const useSupabaseSubscription = <T,>(
  table: string,
  filter?: { column: string; value: any },
  onUpdate?: (payload: any) => void
) => {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    const tenantId = getCurrentTenantId();
    if (!tenantId) return;

    // Initial fetch
    const fetchInitialData = async () => {
      let query = supabase
        .from(table)
        .select('*')
        .eq('tenant_id', tenantId);

      if (filter) {
        query = query.eq(filter.column, filter.value);
      }

      const { data: initialData } = await query;
      if (initialData) {
        setData(initialData as T[]);
      }
    };

    fetchInitialData();

    // Set up real-time subscription
    const channel = supabase
      .channel(`${table}_changes`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: table,
          filter: filter ? `${filter.column}=eq.${filter.value}` : undefined,
        },
        (payload) => {
          if (onUpdate) {
            onUpdate(payload);
          }

          // Update local state based on event type
          if (payload.eventType === 'INSERT') {
            setData((prev) => [payload.new as T, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setData((prev) =>
              prev.map((item: any) =>
                item.id === payload.new.id ? (payload.new as T) : item
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setData((prev) =>
              prev.filter((item: any) => item.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, filter?.column, filter?.value]);

  return data;
};

// Hook to check if Supabase is configured
export const useSupabaseStatus = () => {
  const [isConfigured, setIsConfigured] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      const url = import.meta.env.VITE_SUPABASE_URL;
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

      setIsConfigured(!!(url && key));

      if (url && key) {
        try {
          // Test connection
          const { error } = await supabase.from('tenants').select('count').limit(1);
          setIsConnected(!error);
        } catch {
          setIsConnected(false);
        }
      }
    };

    checkStatus();
  }, []);

  return { isConfigured, isConnected };
};
