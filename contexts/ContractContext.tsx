


import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { DEFAULT_CONTRACT_TEMPLATE } from '../utils/legalTemplate';
import { supabase } from '../services/supabaseClient';
// FIX: Import Database type for casting to fix Supabase client type inference issues.
import type { Database } from '../supabase';

const CONTRACT_SETTING_ID = 'contract-template';

interface ContractContextType {
  contractTemplate: string;
  setContractTemplate: (template: string) => Promise<void>;
  isLoading: boolean;
}

const ContractContext = createContext<ContractContextType | undefined>(undefined);

export const ContractProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [contractTemplate, setContractTemplateState] = useState<string>(DEFAULT_CONTRACT_TEMPLATE);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTemplate = useCallback(async () => {
    setIsLoading(true);
    // The query correctly targets the 'settings' table and filters by the 'id' for 'contract-template'.
    const { data, error } = await supabase
      .from('settings')
      .select('content')
      .eq('id', CONTRACT_SETTING_ID)
      .single();

    // This check correctly handles cases where the row might not exist (data is null) or
    // the 'content' field might be invalid (not a string), while allowing an empty string as a valid template.
    if (data && typeof data.content === 'string') {
      setContractTemplateState(data.content);
    } else {
      // Fallback to the default template if no valid entry is found in the database.
      // We also log the Supabase error for debugging if one occurred, which is helpful for issues
      // like the 'settings' table not existing.
      console.warn("No valid contract template found in database, using default.", error);
      setContractTemplateState(DEFAULT_CONTRACT_TEMPLATE);
    }
    setIsLoading(false);
  }, []);
  
  useEffect(() => {
    fetchTemplate();
  }, [fetchTemplate]);


  const setContractTemplate = async (template: string) => {
    // FIX: Removed 'as any' cast. With correct Supabase types, this is no longer needed.
    const { error } = await supabase
      .from('settings')
      .upsert({ id: CONTRACT_SETTING_ID, content: template });
      
    if (error) {
        console.error("Failed to save contract template to Supabase", error);
        throw error;
    }
    setContractTemplateState(template);
  };

  return (
    <ContractContext.Provider value={{ contractTemplate, setContractTemplate, isLoading }}>
      {children}
    </ContractContext.Provider>
  );
};

export const useContractTemplate = (): ContractContextType => {
  const context = useContext(ContractContext);
  if (context === undefined) {
    throw new Error('useContractTemplate must be used within a ContractProvider');
  }
  return context;
};