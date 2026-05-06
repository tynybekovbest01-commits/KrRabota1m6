import { create } from 'zustand';

export const useContactStore = create((set) => ({
  contacts: [],
  addContact: (name, phone) =>
    set((state) => ({
      contacts: [
        {
          id: crypto.randomUUID(),
          name: name.trim(),
          phone: phone.trim(),
        },
        ...state.contacts,
      ],
    })),
  removeContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((contact) => contact.id !== id),
    })),
}));
