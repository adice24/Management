import { useState } from 'react';
import axios from '../api/axios';
import { toast } from 'react-hot-toast';

export const useInterns = () => {
  const [loading, setLoading] = useState(false);

  const addIntern = async (internData) => {
    setLoading(true);
    try {
      await axios.post('/interns', internData);
      toast.success('Intern added successfully');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add intern');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateIntern = async (id, internData) => {
    setLoading(true);
    try {
      await axios.put(`/interns/${id}`, internData);
      toast.success('Intern updated successfully');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update intern');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteIntern = async (id) => {
    try {
      await axios.delete(`/interns/${id}`);
      toast.success('Intern deleted');
      return true;
    } catch (err) {
      toast.error('Failed to delete intern');
      return false;
    }
  };

  return { addIntern, updateIntern, deleteIntern, loading };
};
