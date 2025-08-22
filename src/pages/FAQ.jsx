import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "¿Cómo funciona el bot de trading?",
      answer: "Nuestro bot utiliza algoritmos avanzados de inteligencia artificial y análisis técnico para identificar oportunidades de trading en el mercado de divisas. Opera 24/7 analizando patrones de mercado, indicadores técnicos y señales de entrada/salida para ejecutar operaciones automáticamente en tu cuenta de trading."
    },
    {
      question: "¿Es seguro invertir con este sistema?",
      answer: "Sí, la seguridad es nuestra prioridad. El bot incluye sistemas avanzados de gestión de riesgos, stop-loss automáticos y límites de exposición. Además, nunca tenemos acceso directo a tus fondos - el bot opera a través de APIs seguras de brokers regulados. También ofrecemos una garantía de devolución de 30 días."
    },
    {
      question: "¿Qué rendimiento garantiza el sistema?",
      answer: "Nuestro bot ha demostrado un rendimiento promedio del 5% mensual basado en datos históricos y backtesting. Sin embargo, es importante entender que el trading conlleva riesgos y los rendimientos pasados no garantizan resultados futuros. Siempre recomendamos invertir solo lo que puedas permitirte perder."
    },
    {
      question: "¿Cómo instalo el software?",
      answer: "La instalación es muy sencilla. Después de la compra, recibirás un manual detallado paso a paso y acceso a nuestro equipo de soporte. El proceso incluye: 1) Descargar el software, 2) Configurar tu cuenta de broker, 3) Conectar el bot mediante API, 4) Configurar parámetros de riesgo. Nuestro equipo te asistirá durante todo el proceso."
    },
    {
      question: "¿Necesito experiencia previa en trading?",
      answer: "No es necesario tener experiencia previa. El bot está diseñado para ser completamente automático. Sin embargo, recomendamos entender los conceptos básicos del trading de divisas. Proporcionamos materiales educativos, webinars y soporte continuo para ayudarte a comprender mejor el funcionamiento del sistema."
    },
    {
      question: "¿Con qué brokers es compatible?",
      answer: "Nuestro bot es compatible con los principales brokers regulados que ofrecen trading de divisas y CFDs, incluyendo MetaTrader 4/5, cTrader y plataformas propietarias. Durante la configuración inicial, te ayudamos a elegir el broker más adecuado según tu ubicación y preferencias."
    },
    {
      question: "¿Qué capital mínimo necesito?",
      answer: "Recomendamos un capital mínimo de €1,000 para comenzar, aunque el bot puede funcionar con cantidades menores. Un capital mayor permite una mejor diversificación y gestión de riesgos. El bot ajusta automáticamente el tamaño de las posiciones según tu capital disponible."
    },
    {
      question: "¿Puedo detener el bot en cualquier momento?",
      answer: "Absolutamente. Tienes control total sobre el bot en todo momento. Puedes pausarlo, detenerlo, ajustar parámetros o cerrar todas las posiciones abiertas cuando lo desees. También puedes configurar horarios específicos de operación según tus preferencias."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Preguntas Frecuentes - The Algorithm PRO</title>
        <meta name="description" content="Resuelve todas tus dudas sobre nuestro bot de trading automático. Seguridad, rendimiento, instalación y más. Respuestas a las preguntas más frecuentes." />
        <meta property="og:title" content="Preguntas Frecuentes - The Algorithm PRO" />
        <meta property="og:description" content="Resuelve todas tus dudas sobre nuestro bot de trading automático. Seguridad, rendimiento, instalación y más. Respuestas a las preguntas más frecuentes." />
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
              Preguntas <span className="gradient-text">Frecuentes</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Encuentra respuestas a las preguntas más comunes sobre nuestro 
              bot de trading automático y cómo puede ayudarte a generar ingresos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#28E9C4] to-[#20d4b8] rounded-lg flex items-center justify-center">
                      <HelpCircle className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0d3953]">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="text-[#28E9C4]">
                    {openIndex === index ? (
                      <ChevronUp className="w-6 h-6" />
                    ) : (
                      <ChevronDown className="w-6 h-6" />
                    )}
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? 'auto' : 0,
                    opacity: openIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6">
                    <div className="pl-14">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-gradient-to-r from-[#0d3953] to-[#1a4a66] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black mb-6">
              ¿Tienes más preguntas?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Nuestro equipo de soporte está disponible 24/7 para resolver 
              cualquier duda que puedas tener sobre nuestro sistema.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contacto" 
                className="btn-primary bg-[#28E9C4] hover:bg-[#20d4b8] inline-block"
              >
                Contactar Soporte
              </a>
              <a 
                href="mailto:info@algorithmpro.com" 
                className="btn-secondary border-white text-white hover:bg-white hover:text-[#0d3953] inline-block"
              >
                Enviar Email
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default FAQ;