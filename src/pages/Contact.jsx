import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Esta función aún no está implementada",
      description: "¡Pero no te preocupes! Puedes solicitarla en tu próximo mensaje 🚀"
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "info@algorithmpro.com",
      description: "Respuesta en menos de 24 horas"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Teléfono",
      content: "+34 900 123 456",
      description: "Lunes a Viernes, 9:00 - 18:00"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Oficina",
      content: "Madrid, España",
      description: "Calle Serrano 123, 28006"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Soporte 24/7",
      content: "Siempre disponible",
      description: "Para clientes Premium y Enterprise"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contacto - The Algorithm PRO</title>
        <meta name="description" content="Contacta con The Algorithm PRO. Soporte 24/7, consultas sobre nuestro bot de trading automático. Email: info@algorithmpro.com, Teléfono: +34 900 123 456" />
        <meta property="og:title" content="Contacto - The Algorithm PRO" />
        <meta property="og:description" content="Contacta con The Algorithm PRO. Soporte 24/7, consultas sobre nuestro bot de trading automático. Email: info@algorithmpro.com, Teléfono: +34 900 123 456" />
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
              <span className="gradient-text">Contacto</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ¿Tienes preguntas sobre nuestro bot de trading? Nuestro equipo 
              está aquí para ayudarte a comenzar tu camino hacia la libertad financiera.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg card-hover text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#28E9C4] to-[#20d4b8] rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0d3953] mb-2">
                  {info.title}
                </h3>
                <p className="text-[#0d3953] font-semibold mb-1">
                  {info.content}
                </p>
                <p className="text-gray-500 text-sm">
                  {info.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-black text-[#0d3953] mb-6">
                Envíanos un mensaje
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Completa el formulario y nos pondremos en contacto contigo 
                en menos de 24 horas. Si tienes preguntas urgentes, 
                puedes llamarnos directamente.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#0d3953] mb-2">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#28E9C4] focus:border-transparent transition-all"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0d3953] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#28E9C4] focus:border-transparent transition-all"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0d3953] mb-2">
                    Asunto
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#28E9C4] focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="info">Información general</option>
                    <option value="support">Soporte técnico</option>
                    <option value="sales">Consulta de ventas</option>
                    <option value="partnership">Asociación comercial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0d3953] mb-2">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#28E9C4] focus:border-transparent transition-all resize-none"
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Enviar Mensaje</span>
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:pl-8"
            >
              <h3 className="text-2xl font-bold text-[#0d3953] mb-6">
                ¿Por qué contactarnos?
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#28E9C4] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0d3953] mb-2">
                      Consulta personalizada
                    </h4>
                    <p className="text-gray-600">
                      Analizamos tu perfil de inversor y te recomendamos 
                      la mejor estrategia para tus objetivos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#28E9C4] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0d3953] mb-2">
                      Soporte técnico experto
                    </h4>
                    <p className="text-gray-600">
                      Nuestro equipo técnico te ayuda con la instalación 
                      y configuración del bot paso a paso.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#28E9C4] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0d3953] mb-2">
                      Seguimiento continuo
                    </h4>
                    <p className="text-gray-600">
                      Monitoreamos el rendimiento de tu bot y te 
                      proporcionamos reportes detallados.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-[#0d3953] to-[#1a4a66] rounded-2xl text-white">
                <h4 className="font-bold mb-3">¿Necesitas ayuda inmediata?</h4>
                <p className="text-sm opacity-90 mb-4">
                  Para consultas urgentes, nuestro equipo de soporte 
                  está disponible por WhatsApp.
                </p>
                <button className="bg-[#28E9C4] text-[#0d3953] px-4 py-2 rounded-lg font-semibold hover:bg-[#20d4b8] transition-colors">
                  Contactar por WhatsApp
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;