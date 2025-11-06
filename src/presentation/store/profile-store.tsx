import { create } from 'zustand';

export interface ProfileState {
  name: string;
  email: string;

  changeProfile: (name: string, email:string) => void;
}

export const useProfileStore = create<ProfileState>()((set, get) => ({
  name: 'Mateo Elías',
  email: 'mateo@email.com',
  changeProfile: (name, email) => (
    set({name, email})
  ) 
}));
