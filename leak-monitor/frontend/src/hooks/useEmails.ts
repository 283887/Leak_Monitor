import { useState, useEffect, useCallback } from 'react';
import { emailsApi } from '../api/endpoints';
import { MonitoredEmail } from '../types';

export const useEmails = () => {
  const [emails, setEmails] = useState<MonitoredEmail[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchEmails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await emailsApi.list();
      setEmails(response.data);
    } catch (error) {
      console.error('Nie udało się pobrać maili');
    } finally {
      setLoading(false);
    }
  }, []);

  const addEmail = async (address: string) => {
    await emailsApi.add(address);
    await fetchEmails(); // Odśwież listę po dodaniu
  };

  const removeEmail = async (id: string) => {
    await emailsApi.delete(id);
    setEmails((prev) => prev.filter((e) => e.id !== id));
  };

  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]);

  return { emails, loading, addEmail, removeEmail, refresh: fetchEmails };
};
