// src/store/useEditorStore.js
import { create } from 'zustand';

export const useEditorStore = create((set) => ({
  // UI State: Is the editor fully mounted and ready?
  isEditorReady: false,
  setEditorReady: (status) => set({ isEditorReady: status }),

  // UI State: Is the user currently trying to insert a table?
  isTableModalOpen: false,
  setTableModalOpen: (status) => set({ isTableModalOpen: status }),
}));