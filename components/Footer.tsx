export function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm">
            <p>&copy; 2024 Abstract AGW dApp. Built on Abstract Testnet.</p>
          </div>
          <div className="flex items-center space-x-6">
            <a
              href="https://explorer.testnet.abs.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-400 text-sm transition-colors"
            >
              Block Explorer
            </a>
            <a
              href="https://docs.abs.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-400 text-sm transition-colors"
            >
              Documentation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
