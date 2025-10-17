'use client';

import { WalletConnect } from '@/components/WalletConnect';
import { Dashboard } from '@/components/Dashboard';
import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        {!isConnected ? <WalletConnect /> : <Dashboard />}
      </main>
      <Footer />
    </div>
  );
}
