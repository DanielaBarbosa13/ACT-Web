
const techStocks = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'NVDA', 'META', 'NFLX', 'ADBE', 'CRM'];
const cryptoAssets = ['BTC', 'ETH', 'SOL'];

// This function simulates fetching data from the AI engine
export const getPredictedPrices = (clientId) => {
    console.log(`Fetching predicted prices for client: ${clientId}`);

    // We return a Promise to simulate a real network request (which takes time)
    return new Promise((resolve) => {
        setTimeout(() => {
            const predictions = {
                stocks: techStocks.map(stock => ({
                    ticker: stock,
                    currentPrice: (Math.random() * 500 + 50).toFixed(2),
                    predictedPrice: (Math.random() * 550 + 45).toFixed(2),
                    signal: ['BUY', 'SELL', 'HOLD'][Math.floor(Math.random() * 3)]
                })),
                crypto: cryptoAssets.map(asset => ({
                    ticker: asset,
                    currentPrice: (Math.random() * 50000 + 1000).toFixed(2),
                    predictedPrice: (Math.random() * 55000 + 900).toFixed(2),
                    signal: ['BUY', 'SELL', 'HOLD'][Math.floor(Math.random() * 3)]
                }))
            };
            resolve(predictions);
        }, 1000); // Simulate a 1-second delay
    });
};