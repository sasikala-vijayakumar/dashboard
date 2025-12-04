import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUsers, setError } from '../store/usersSlice';
import type { RootState } from '../store';

export const useFetchUsers = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state: RootState) => state.users);

  useEffect(() => {
    const fetchUsers = async () => {
      dispatch(setLoading(true));
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        const response = await fetch('/data/users.json');
        const data = await response.json();
        dispatch(setUsers(data));
      } catch (err) {
        dispatch(setError(err instanceof Error ? err.message : 'Failed to fetch users'));
      }
    };

    if (data.length === 0) {
      fetchUsers();
    }
  }, [dispatch, data.length]);

  return { data, loading, error };
};
