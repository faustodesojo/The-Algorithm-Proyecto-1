import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, DollarSign, Euro, Bitcoin } from 'lucide-react';

const MarketMonitoring = () => {
  const [marketData, setMarketData] = useState([
    {
      symbol: 'AUD/USD',
      name: 'Dólar Australiano',
      price: 0.6542,
      change: 0.0023,
      changePercent: 0.35,
      icon: <DollarSign className="w-6 h-6" />,
      color: 'text-green-500'
    },
    {
      symbol: 'EUR/USD',
      name: 'Euro',
      price: 1.0876,
      change: -0.0012,
      changePercent: -0.11,
      icon: <Euro className="w-6 h-6" />,
      color: 'text-red-500'
    },
    {
      symbol: 'BTC/USD',
      name: 'Bitcoin',
      price: 43250.00,
      change: 1250.00,
      changePercent: 2.98,
      icon: <Bitcoin className="w-6 h-6" />,
      color: 'text-green-500'
    }
  ]);

  // Simular actualizaciones en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prevData => 
        prevData.map(item => {
          const randomChange = (Math.random() - 0.5) * 0.01;
          const newPrice = item.price + randomChange;
          const change = newPrice - item.price;
          const changePercent = (change / item.price) * 100;
          
          return {
            ...item,
            price: newPrice,
            change: change,
            changePercent: changePercent,
            color: changePercent >= 0 ? 'text-green-500' : 'text-red-500'
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const generateChartData = () => {
    const points = [];
    for (let i = 0; i < 50; i++) {
      const x = (i / 49) * 400;
      const y = 100 + Math.sin(i * 0.2) * 30 + Math.random() * 20;
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  const tradingSignals = [
    {
      pair: 'EUR/USD',
      signal: 'COMPRA',
      strength: 'Fuerte',
      time: '14:32',
      profit: '+2.3%'
    },
    {
      pair: 'AUD/USD',
      signal: 'VENTA',
      strength: 'Moderada',
      time: '14:15',
      profit: '+1.8%'
    },
    {
      pair: 'BTC/USD',
      signal: 'COMPRA',
      strength: 'Fuerte',
      time: '13:58',
      profit: '+4.2%'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Monitoreo de Mercado - The Algorithm PRO</title>
        <meta name="description" content="Monitoreo en tiempo real de divisas: Dólar Australiano, Euro y Bitcoin. Señales de trading automático y análisis de mercado actualizado." />
        <meta property="og:title" content="Monitoreo de Mercado - The Algorithm PRO" />
        <meta property="og:description" content="Monitoreo en tiempo real de divisas: Dólar Australiano, Euro y Bitcoin. Señales de trading automático y análisis de mercado actualizado." />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-20 tech-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-black text-[#0d3953] mb-6">
              Monitoreo de <span className="gradient-text">Mercado</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Seguimiento en tiempo real de las principales divisas y criptomonedas 
              que opera nuestro algoritmo de trading.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Market Overview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl font-black text-[#0d3953] mb-8 text-center">
              Cotizaciones en Tiempo Real
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {marketData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-lg card-hover"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0d3953] to-[#28E9C4] rounded-lg flex items-center justify-center text-white">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0d3953]">{item.symbol}</h3>
                      <p className="text-sm text-gray-500">{item.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 text-[#28E9C4] animate-pulse" />
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-3xl font-black text-[#0d3953] mb-1">
                    {item.price.toFixed(item.symbol === 'BTC/USD' ? 2 : 4)}
                  </div>
                  <div className={`flex items-center space-x-2 ${item.color}`}>
                    {item.changePercent >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span className="font-semibold">
                      {item.changePercent >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>

                {/* Mini Chart */}
                <div className="h-20 bg-gray-50 rounded-lg p-2">
                  <svg width="100%" height="100%" viewBox="0 0 400 80">
                    <polyline
                      points={generateChartData()}
                      fill="none"
                      stroke={item.changePercent >= 0 ? "#10b981" : "#ef4444"}
                      strokeWidth="2"
                      className="chart-line"
                    />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trading Signals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-[#0d3953] mb-6 flex items-center">
              <Activity className="w-6 h-6 text-[#28E9C4] mr-3" />
              Señales de Trading Recientes
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-[#0d3953]">Par</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#0d3953]">Señal</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#0d3953]">Fuerza</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#0d3953]">Hora</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#0d3953]">Beneficio</th>
                  </tr>
                </thead>
                <tbody>
                  {tradingSignals.map((signal, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4 font-medium">{signal.pair}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          signal.signal === 'COMPRA' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {signal.signal}
                        </span>
                      </td>
                      <td className="py-4 px-4">{signal.strength}</td>
                      <td className="py-4 px-4 text-gray-600">{signal.time}</td>
                      <td className="py-4 px-4 font-semibold text-green-600">{signal.profit}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Performance Stats */}
      <section className="section-padding bg-gradient-to-r from-[#0d3953] to-[#1a4a66] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-black mb-6">
              Rendimiento del Algoritmo
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Estadísticas en tiempo real del rendimiento de nuestro bot de trading automático.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Rendimiento Mensual', value: '5.2%', icon: <TrendingUp className="w-8 h-8" /> },
              { label: 'Operaciones Exitosas', value: '87%', icon: <Activity className="w-8 h-8" /> },
              { label: 'Tiempo Activo', value: '99.9%', icon: <Activity className="w-8 h-8" /> },
              { label: 'Drawdown Máximo', value: '2.1%', icon: <TrendingDown className="w-8 h-8" /> }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-[#28E9C4] mb-4 mx-auto">
                  {stat.icon}
                </div>
                <div className="text-3xl font-black mb-2">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default MarketMonitoring;