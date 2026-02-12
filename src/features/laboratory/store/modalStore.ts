import { create } from 'zustand';

interface ModalState {
  isCreateOrderOpen: boolean;
  isConfirmDialogOpen: boolean;
  isParameterEditorOpen: boolean;
  isBarcodePreviewOpen: boolean;
  modalProps: Record<string, unknown>;
  openModal: (modal: keyof Pick<ModalState, 'isCreateOrderOpen' | 'isConfirmDialogOpen' | 'isParameterEditorOpen' | 'isBarcodePreviewOpen'>, props?: Record<string, unknown>) => void;
  closeModal: (modal: keyof Pick<ModalState, 'isCreateOrderOpen' | 'isConfirmDialogOpen' | 'isParameterEditorOpen' | 'isBarcodePreviewOpen'>) => void;
  closeAll: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isCreateOrderOpen: false,
  isConfirmDialogOpen: false,
  isParameterEditorOpen: false,
  isBarcodePreviewOpen: false,
  modalProps: {},
  openModal: (modal, props = {}) => set({ [modal]: true, modalProps: props }),
  closeModal: (modal) => set({ [modal]: false, modalProps: {} }),
  closeAll: () =>
    set({
      isCreateOrderOpen: false,
      isConfirmDialogOpen: false,
      isParameterEditorOpen: false,
      isBarcodePreviewOpen: false,
      modalProps: {},
    }),
}));
