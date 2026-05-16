import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { TransactionProvider } from './context/TransactionContext'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Statistics from './pages/Statistics'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'transactions':
        return <Transactions />
      case 'statistics':
        return <Statistics />
      default:
        return <Dashboard />
    }
  }

  return (
    <ThemeProvider>
      <TransactionProvider>
        <div className="app">
          <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
          <main className="main-content">
            {renderPage()}
          </main>
        </div>
      </TransactionProvider>
    </ThemeProvider>
  )
}
