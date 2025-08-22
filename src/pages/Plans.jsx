import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Plans = () => {
  const { toast } = useToast();

  const handlePurchase = (planName) => {
    toast({
      title: "🚧 Esta función aún no está implementada",
      description: "¡Pero no te preocupes! Puedes solicitarla en tu próximo mensaje 🚀"
    });
  };

  const plans = [
    {
      name: "Básico",
      price: "€299",
      period: "una vez",
      description: "Perfecto para comenzar en el trading automático",
      icon: <Star className="w-8 h-8" />,
      features: [
        "Bot de trading básico",
        "Soporte por email",
        "Actualizaciones gratuitas por 6 meses",
        "Manual de instalación",
        "Acceso a comunidad"
      ],
      popular: false,
      color: "from-gray-500 to-gray-600"
    },
    {
      name: "Profesional",
      price: "€599",
      period: "una vez",
      description: "La opción más popular para traders serios",
      icon: <Zap className="w-8 h-8" />,
      features: [
        "Bot de trading avanzado",
        "Soporte prioritario 24/7",
        "Actualizaciones gratuitas por 1 año",
        "Configuración personalizada",
        "Análisis de rendimiento",
        "Webinars exclusivos",
        "Gestión de múltiples cuentas"
      ],
      popular: true,
      color: "from-[#28E9C4] to-[#20d4b8]"
    },
    {
      name: "Enterprise",
      price: "€1,299",
      period: "una vez",
      description: "Para inversores institucionales y grandes capitales",
      icon: <Crown className="w-8 h-8" />,
      features: [
        "Bot de trading premium",
        "Soporte dedicado 24/7",
        "Actualizaciones de por vida",
        "Configuración white-label",
        "API personalizada",
        "Consultoría estratégica",
        "Gestión ilimitada de cuentas",
        "Reportes avanzados"
      ],
      popular: false,
      color: "from-[#0d3953] to-[#1a4a66]"
    }
  ];

  const maintenancePackages = [
    {
      name: "Mantenimiento Básico",
      price: "€49",
      period: "mes",
      features: [
        "Actualizaciones de seguridad",
        "Soporte por email",
        "Monitoreo básico"
      ]
    },
    {
      name: "Mantenimiento Premium",
      price: "€99",
      period: "mes",
      features: [
        "Todas las características básicas",
        "Soporte prioritario 24/7",
        "Optimizaciones mensuales",
        "Reportes detallados"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Planes y Precios - The Algorithm PRO</title>
        <meta name="description" content="Descubre nuestros planes de bot de trading automático. Desde €299 con rendimiento del 5% mensual. Incluye soporte, actualizaciones y configuración personalizada." />
        <meta property="og:title" content="Planes y Precios - The Algorithm PRO" />
        <meta property="og:description" content="Descubre nuestros planes de bot de trading automático. Desde €299 con rendimiento del 5% mensual. Incluye soporte, actualizaciones y configuración personalizada." />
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
              Planes y <span className="gradient-text">Precios</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Elige el plan perfecto para comenzar a generar ingresos pasivos 
              con nuestro bot de trading automático.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative bg-white rounded-2xl shadow-lg card-hover ${
                  plan.popular ? 'ring-2 ring-[#28E9C4] scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-[#28E9C4] text-white px-6 py-2 rounded-full text-sm font-bold">
                      Más Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center text-white mb-6`}>
                    {plan.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-[#0d3953] mb-2">
                    {plan.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-6">
                    <span className="text-4xl font-black text-[#0d3953]">
                      {plan.price}
                    </span>
                    <span className="text-gray-500 ml-2">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-[#28E9C4] flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePurchase(plan.name)}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                      plan.popular
                        ? 'bg-[#28E9C4] text-white hover:bg-[#20d4b8] hover:transform hover:scale-105'
                        : 'bg-gray-100 text-[#0d3953] hover:bg-gray-200'
                    }`}
                  >
                    Comprar {plan.name}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Packages */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-[#0d3953] mb-6">
              Paquetes de <span className="gradient-text">Mantenimiento</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mantén tu bot siempre actualizado y optimizado con nuestros 
              paquetes de mantenimiento profesional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {maintenancePackages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover"
              >
                <h3 className="text-2xl font-bold text-[#0d3953] mb-4">
                  {pkg.name}
                </h3>
                
                <div className="mb-6">
                  <span className="text-3xl font-black text-[#0d3953]">
                    {pkg.price}
                  </span>
                  <span className="text-gray-500 ml-2">
                    /{pkg.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-[#28E9C4] flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(pkg.name)}
                  className="w-full btn-secondary"
                >
                  Contratar Mantenimiento
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="section-padding bg-gradient-to-r from-[#0d3953] to-[#1a4a66] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black mb-6">
              Garantía de Satisfacción
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Estamos tan seguros de la calidad de nuestro bot que ofrecemos 
              una garantía de devolución del 100% durante los primeros 30 días.
            </p>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-2xl mx-auto">
              <p className="text-lg opacity-90">
                Si no estás completamente satisfecho con los resultados, 
                te devolvemos tu dinero sin preguntas.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Plans;