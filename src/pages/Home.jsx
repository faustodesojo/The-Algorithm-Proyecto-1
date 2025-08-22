import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3, Users, Award } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Home = () => {
  const { toast } = useToast();

  const handleCTA = () => {
    toast({
      title: "🚧 Esta función aún no está implementada",
      description: "¡Pero no te preocupes! Puedes solicitarla en tu próximo mensaje 🚀"
    });
  };

  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Rendimiento del 5% Mensual",
      description: "Nuestro algoritmo avanzado genera un rendimiento promedio constante del 5% mensual."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Inversión Segura",
      description: "Sistema de gestión de riesgos integrado para proteger tu capital en todo momento."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Trading Automático",
      description: "Operaciones 24/7 sin intervención manual, aprovechando cada oportunidad del mercado."
    }
  ];

  const stats = [
    { number: "5%", label: "Rendimiento Mensual" },
    { number: "24/7", label: "Trading Automático" },
    { number: "1000+", label: "Clientes Satisfechos" },
    { number: "99.9%", label: "Tiempo de Actividad" }
  ];

  return (
    <>
      <Helmet>
        <title>The Algorithm PRO - Bot de Trading Automático de Divisas</title>
        <meta name="description" content="Bot de trading automático de divisas con rendimiento promedio del 5% mensual. Invierte seguro y haz rendir tu dinero al máximo con nuestro sistema avanzado." />
        <meta property="og:title" content="The Algorithm PRO - Bot de Trading Automático de Divisas" />
        <meta property="og:description" content="Bot de trading automático de divisas con rendimiento promedio del 5% mensual. Invierte seguro y haz rendir tu dinero al máximo con nuestro sistema avanzado." />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center pt-16 tech-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                <span className="gradient-text">The Algorithm</span>
                <br />
                <span className="text-[#0d3953]">PRO</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 font-medium">
                Invierte seguro y haz rendir tu dinero al máximo
              </p>
              <p className="text-lg text-gray-500 mb-10 max-w-lg">
                Bot de trading automático de divisas con un rendimiento promedio del <strong>5% mensual</strong>. 
                Tecnología avanzada para maximizar tus inversiones.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={handleCTA} className="btn-primary flex items-center justify-center space-x-2">
                  <span>Comprar Ahora</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button onClick={handleCTA} className="btn-secondary">
                  Contactar
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="floating-animation">
                <img  
                  className="w-full h-auto rounded-2xl shadow-2xl" 
                  alt="Dashboard de trading automático mostrando gráficos y estadísticas"
                 src="https://images.unsplash.com/photo-1640340435016-1964cf4e723b" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg pulse-glow">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-[#0d3953]">Trading Activo</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#0d3953]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-[#28E9C4] mb-2">
                  {stat.number}
                </div>
                <div className="text-white font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#0d3953] mb-6">
              ¿Por qué elegir <span className="gradient-text">Algorithm PRO</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestro sistema combina inteligencia artificial avanzada con años de experiencia 
              en los mercados financieros para ofrecerte resultados excepcionales.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#28E9C4] to-[#20d4b8] rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0d3953] mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-[#0d3953] to-[#1a4a66] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Comienza a invertir hoy mismo
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
              Únete a miles de inversores que ya están generando ingresos pasivos 
              con nuestro bot de trading automático.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/planes" className="btn-primary bg-[#28E9C4] hover:bg-[#20d4b8]">
                Ver Planes
              </Link>
              <Link to="/contacto" className="btn-secondary1 border-white text-white hover:bg-white hover:text-[#0d3953]">
                Contactar Ahora
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;