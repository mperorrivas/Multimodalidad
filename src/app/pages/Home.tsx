import { Hero } from '../components/Hero';
import { ContentSection } from '../components/ContentSection';
import { FeatureCard } from '../components/FeatureCard';
import { BookOpen, Users, Award, Lightbulb, Stars, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Significado',
      description:
        'El significado se construye con más que solo la lengua. Si entendemos la lengua como un sistema que permite la transmisión de significados, entonces la multimodalidad es el sistema que permite la transmisión de significados, debemos pensar en cómo nuestras interacciones, que involucran diferentes modos, lo construyen.',
    },
    {
      icon: Users,
      title: '"Comunicación"',
      description:
        'Tenemos que dejar de asumir que la lengua es el centro de la comunicación. A veces, la lengua no puede comunicar lo que una expresión permite. La comunicación es integral, y la multimodalidad nos ayuda a entender cómo se construye el significado a través de diferentes modos.',
    },
    {
      icon: Bell,
      title: 'Nuestro contexto',
      description:
        'Nosotros somos docentes de lenguas extranjeras universitarios, por lo que nuestra lectura de la multimodalidad se nutre de nuestras experiencias en el contexto de universidad pública. ',
    },
    {
      icon: Stars,
      title: 'Marco de Multiliteracidades',
      description:
        'Aunque el sitio web esté enfocado en la multimodalidad, discutiremos brevemente cómo el marco de multiliteracidades nos permite acercarnos a nuestro ethos docente. ',
    },
  ];

  return (
    <div>
      <Hero />

      <ContentSection title="Key considerations" background="gray">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </ContentSection>

      <ContentSection title="About This Project">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            We wanted to make this website to present our thoughts in one of the most multimodal ways we could imagine - combining text, images, and interactive elements to create an engaging experience for our visitors. 
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            
          </p>
        </div>
      </ContentSection>
    </div>
  );
}
