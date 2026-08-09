import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { STORAGE_KEY, seedData } from './data/seed.js'

/* ================= Data store (localStorage-backed) ================= */
const DataContext = createContext(null)

function load() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const seed = seedData()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
    return seed
  }
  try {
    return JSON.parse(raw)
  } catch (e) {
    return seedData()
  }
}

export function DataProvider({ children }) {
  const [data, setData] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const get = useCallback((collection) => data[collection] || [], [data])

  const add = useCallback((collection, item) => {
    setData(prev => {
      const items = prev[collection] || []
      const maxId = items.reduce((m, it) => Math.max(m, Number(it.id) || 0), 0)
      const record = { id: maxId + 1, ...item }
      return { ...prev, [collection]: [record, ...items] }
    })
  }, [])

  const update = useCallback((collection, id, patch) => {
    setData(prev => ({
      ...prev,
      [collection]: (prev[collection] || []).map(it => (it.id === id ? { ...it, ...patch } : it)),
    }))
  }, [])

  const remove = useCallback((collection, id) => {
    setData(prev => ({
      ...prev,
      [collection]: (prev[collection] || []).filter(it => it.id !== id),
    }))
  }, [])

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setData(seedData())
  }, [])

  return (
    <DataContext.Provider value={{ data, get, add, update, remove, resetAll }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}

/* ================= Toast notifications ================= */
const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts(t => [...t, { id, message, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600)
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="toast-stack">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type === 'default' ? '' : t.type}`}>
            <span>{t.type === 'success' ? '✅' : t.type === 'danger' ? '⚠️' : 'ℹ️'}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
