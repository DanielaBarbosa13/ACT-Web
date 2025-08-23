import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import GlassCard from './GlassCard';
import { Typography } from '@mui/material';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const FinancialReport = ({ predictions }) => {
  // --- THIS IS THE DATA PREPARATION LOGIC THAT WAS MISSING ---
  const allAssets = [...predictions.stocks, ...predictions.crypto];
  
  const barChartData = {
    labels: allAssets.map(asset => asset.ticker),
    datasets: [
      {
        label: 'Current Price ($)',
        data: allAssets.map(asset => asset.currentPrice),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
      {
        label: 'AI Predicted Price ($)',
        data: allAssets.map(asset => asset.predictedPrice),
        backgroundColor: 'rgba(127, 86, 217, 0.6)', // Using our theme's primary color
      },
    ],
  };

  const signalCounts = {
    BUY: allAssets.filter(asset => asset.signal === 'BUY').length,
    SELL: allAssets.filter(asset => asset.signal === 'SELL').length,
    HOLD: allAssets.filter(asset => asset.signal === 'HOLD').length,
  };

  const pieChartData = {
    labels: ['BUY Signals', 'SELL Signals', 'HOLD Signals'],
    datasets: [
      {
        data: [signalCounts.BUY, signalCounts.SELL, signalCounts.HOLD],
        backgroundColor: [
          '#12B76A', // Green for BUY (from our theme)
          '#F04438', // Red for SELL (from our theme)
          '#98A2B3', // Grey for HOLD (from our theme)
        ],
        borderColor: '#101828', // Match the dark background
        borderWidth: 2,
      },
    ],
  };
  // --- END OF MISSING LOGIC ---

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#FFFFFF' },
      },
      title: {
        display: true,
        text: 'Asset Price Comparison',
        font: { size: 16 },
        color: '#FFFFFF',
      },
    },
    scales: {
      y: {
        ticks: { color: 'rgba(255, 255, 255, 0.7)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
      x: {
        ticks: { color: 'rgba(255, 255, 255, 0.7)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
    },
  };

  return (
    <GlassCard sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>Financial Report</Typography>
      <div style={{ marginBottom: '40px' }}>
        <Typography variant="h6" gutterBottom>Price Analysis</Typography>
        <Bar options={chartOptions} data={barChartData} />
      </div>
      <div>
        <Typography variant="h6" gutterBottom>AI Signal Distribution</Typography>
        <div style={{ maxWidth: '400px', margin: 'auto' }}>
          <Pie data={pieChartData} options={{ plugins: { legend: { labels: { color: '#FFFFFF' } } } }}/>
        </div>
      </div>
    </GlassCard>
  );
};

export default FinancialReport;