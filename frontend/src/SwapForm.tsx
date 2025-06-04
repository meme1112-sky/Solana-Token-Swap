import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import '@solana/wallet-adapter-react-ui/styles.css';

export default function SwapForm() {
  const { publicKey } = useWallet();
  const [inputMint, setInputMint] = useState('So11111111111111111111111111111111111111112'); // wSOL
  const [outputMint, setOutputMint] = useState('7yfosrXAZuwcxEZVffYZrteLfPh3ZyEYBDRtxH69ZyaQ'); // USDT (example)
  const [amount, setAmount] = useState('0.01');
  const [txSignature, setTxSignature] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSwap = async () => {
    alert("Swapping......")
    console.log("👋🏻")
    console.log('inputMint', inputMint);
    console.log('outputMint', outputMint);
    console.log('amount', amount);
    console.log('publicKey', publicKey);
    if (!publicKey) {
      setError('Please connect your wallet first');
      return;
    }

    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      const response = await fetch('http://localhost:3001/api/swap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputMint,
          outputMint,
          amount,
          wallet: publicKey.toString(),
        }),
      });
      const data = await response.json();
      if (data.signature) {
        setTxSignature(data.signature);
      } else {
        setError(data.error || 'Swap failed');
      }
    } catch (err) {
      setError('Failed to execute swap');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Token Swap (Devnet)</h1>
      
      <div style={{ marginBottom: '1rem' }}>
        <WalletMultiButton />
      </div>

      {publicKey && (
        <>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>From Token:</label>
            <select 
              value={inputMint}
              onChange={(e) => setInputMint(e.target.value)}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="So11111111111111111111111111111111111111112">SOL</option>
              <option value="7yfosrXAZuwcxEZVffYZrteLfPh3ZyEYBDRtxH69ZyaQ">DevTokenB</option>
            </select>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>To Token:</label>
            <select 
              value={outputMint}
              onChange={(e) => setOutputMint(e.target.value)}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="7yfosrXAZuwcxEZVffYZrteLfPh3ZyEYBDRtxH69ZyaQ">DevTokenB</option>
              <option value="So11111111111111111111111111111111111111112">SOL</option>
            </select>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount:</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ width: '96%', padding: '0.5rem' }}
              min="0"
              step="0.000000001"
            />
          </div>

          <button 
            onClick={handleSwap}
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: '#512da8',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1
            }}
          >
            {isLoading ? 'Swapping...' : 'Swap'}
          </button>

          {error && (
            <div style={{ color: 'red', marginTop: '1rem' }}>
              {error}
            </div>
          )}

          {txSignature && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
              <p style={{ color: '#2e7d32', margin: 0 }}>✅ Transaction Sent!</p>
              <a
                href={`https://explorer.solana.com/tx/${txSignature}?cluster=devnet`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1976d2', textDecoration: 'none' }}
              >
                View on Explorer
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
}
