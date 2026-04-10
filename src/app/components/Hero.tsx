import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import image1 from '../media/1.png';

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center bg-gradient-to-br from-white via-blue-50/30 to-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(43,129,227,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4 px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full"
            >
              <span className="text-sm font-medium text-[#2b81e3]">Welcome to Mayra and Manye's website!</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight">
              Multimodalidad
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed text-justify">
              Este sitio web presenta una síntesis crítica de la multimodalidad como fenómeno social, campo de estudio y enfoque metodológico de investigación, con énfasis en su pertinencia para la enseñanza de lenguas extranjeras. La idea central es sencilla: las personas no “comunican” solo con palabras. Construimos significado combinando habla y escritura con gestos, mirada, imagen, espacio, objetos, sonido y tecnologías. Por eso, comprender multimodalidad implica mirar la comunicación como un “todo” integrado y no como una suma de partes aisladas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/research"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#2b81e3] text-white font-medium rounded-lg hover:bg-[#2470cc] transition-all duration-200 group"
              >
                What is it?
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/publications"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#2b81e3] font-medium rounded-lg border-2 border-[#2b81e3] hover:bg-blue-50 transition-all duration-200"
              >
                Pedagogy and Multimodality
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-[#2b81e3] to-[#1d5fb8] p-8 shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.1),transparent_70%)] rounded-2xl" />
              <div className="relative h-full flex flex-col items-center justify-center text-white text-center">
                <img src={image1} alt="Featured Visual" className="w-full h-full object-cover rounded-lg" />
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
