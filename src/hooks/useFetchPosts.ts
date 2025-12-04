import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setPosts, setError } from '../store/postsSlice';
import type { RootState } from '../store';

export const useFetchPosts = (userId?: number) => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    const fetchPosts = async () => {
      dispatch(setLoading(true));
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        const response = await fetch('/data/posts.json');
        const allPosts = await response.json();
        
        // Filter posts by userId if provided
        const filteredPosts = userId
          ? allPosts.filter((post: { userId: number }) => post.userId === userId)
          : allPosts;
        
        dispatch(setPosts(filteredPosts));
      } catch (err) {
        dispatch(setError(err instanceof Error ? err.message : 'Failed to fetch posts'));
      }
    };

    fetchPosts();
  }, [userId, dispatch]);

  return { data, loading, error };
};
