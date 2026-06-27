import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  code?: string
}

export interface Version {
  id: string
  version: number
  code: string
  timestamp: number
  description?: string
}

export interface Chat {
  id: string
  title: string
  messages: Message[]
  versions: Version[]
  createdAt: number
  updatedAt: number
  currentModel: 'flash' | 'pro'
}

interface Store {
  chats: Chat[]
  currentChatId: string | null
  geminiKey: string
  vercelToken: string
  createChat: () => void
  deleteChat: (id: string) => void
  updateChat: (id: string, updates: Partial<Chat>) => void
  addMessage: (chatId: string, message: Message) => void
  addVersion: (chatId: string, version: Version) => void
  setCurrentChat: (id: string) => void
  setGeminiKey: (key: string) => void
  setVercelToken: (token: string) => void
  getCurrentChat: () => Chat | undefined
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      chats: [],
      currentChatId: null,
      geminiKey: '',
      vercelToken: '',
      
      createChat: () => {
        const newChat: Chat = {
          id: Date.now().toString(),
          title: 'New Chat',
          messages: [],
          versions: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
          currentModel: 'flash'
        }
        set((state) => ({
          chats: [newChat, ...state.chats],
          currentChatId: newChat.id
        }))
      },
      
      deleteChat: (id: string) => {
        set((state) => ({
          chats: state.chats.filter((c) => c.id !== id),
          currentChatId: state.currentChatId === id ? null : state.currentChatId
        }))
      },
      
      updateChat: (id: string, updates: Partial<Chat>) => {
        set((state) => ({
          chats: state.chats.map((c) =>
            c.id === id ? { ...c, ...updates, updatedAt: Date.now() } : c
          )
        }))
      },
      
      addMessage: (chatId: string, message: Message) => {
        set((state) => ({
          chats: state.chats.map((c) =>
            c.id === chatId
              ? { ...c, messages: [...c.messages, message] }
              : c
          )
        }))
      },
      
      addVersion: (chatId: string, version: Version) => {
        set((state) => ({
          chats: state.chats.map((c) =>
            c.id === chatId
              ? { ...c, versions: [...c.versions, version] }
              : c
          )
        }))
      },
      
      setCurrentChat: (id: string) => {
        set({ currentChatId: id })
      },
      
      setGeminiKey: (key: string) => {
        set({ geminiKey: key })
      },
      
      setVercelToken: (token: string) => {
        set({ vercelToken: token })
      },
      
      getCurrentChat: () => {
        const state = get()
        return state.chats.find((c) => c.id === state.currentChatId)
      }
    }),
    {
      name: 'v0-dev-store'
    }
  )
)
