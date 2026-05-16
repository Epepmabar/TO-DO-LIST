import { createContext, useContext, useState, useEffect } from 'react'

const TransactionContext = createContext(undefined)

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    // Load transactions from localStorage
    try {
      const saved = localStorage.getItem('transactions')
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Error loading transactions:', error)
      return []
    }
  })

  // Save to localStorage whenever transactions change
  useEffect(() => {
    try {
      localStorage.setItem('transactions', JSON.stringify(transactions))
    } catch (error) {
      console.error('Error saving transactions:', error)
    }
  }, [transactions])

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setTransactions([newTransaction, ...transactions])
    return newTransaction
  }

  const updateTransaction = (id, updates) => {
    setTransactions(
      transactions.map(t => (t.id === id ? { ...t, ...updates } : t))
    )
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const value = {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  }

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactions() {
  const context = useContext(TransactionContext)
  if (context === undefined) {
    throw new Error('useTransactions must be used within TransactionProvider')
  }
  return context
}
