import { useState } from 'react';
import { leaksApi } from '../api/endpoints';
import { Breach } from '../types';

export const useBreaches = () => {
  const [results, setResults] = useState<Breach[]>([]);
  const [loading, setLoading] = useState(false);

  const checkLeakingEmail = async (email: string) => {
    try {
      setLoading(true);
      const response = await leaksApi.checkEmail(email);
      setResults(response.data);
    } catch (error) {
      console.error('Błąd podczas sprawdzania wycieków');
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, checkLeakingEmail };
};
