import { createSlice,type PayloadAction } from '@reduxjs/toolkit';
import type { Post } from '../types';

interface PostsState {
  data: Post[];
  loading: boolean;
  error: string | null;
}

const initialState: PostsState = {
  data: [],
  loading: false,
  error: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    addPost: (state, action: PayloadAction<Post>) => {
      state.data.push(action.payload);
    },
    updatePost: (state, action: PayloadAction<Post>) => {
      const index = state.data.findIndex((post) => post.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    },
    deletePost: (state, action: PayloadAction<number>) => {
      state.data = state.data.filter((post) => post.id !== action.payload);
    },
  },
});

export const { setLoading, setPosts, setError, addPost, updatePost, deletePost } =
  postsSlice.actions;
export default postsSlice.reducer;
