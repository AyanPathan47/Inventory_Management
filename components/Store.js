import { create } from 'zustand'

const useStore = create((set)=>({
    isLoggedIn: false,
    setIsLoggedIn: (value) => set({ isLoggedIn: value })
}))

export { useStore } 