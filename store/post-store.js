// store/post-store.js
import { create } from "zustand";

export const usePostStore = create((set) => ({
  posts: [],
  setPosts: (posts) => set({ posts }),
  setPost: (post) =>
    set((state) => ({
      posts: state.posts.some((p) => p.id === post.id)
        ? state.posts.map((p) => (p.id === post.id ? post : p))
        : [post, ...state.posts],
    })),
  removePost: (id) =>
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== id),
    })),
}));
