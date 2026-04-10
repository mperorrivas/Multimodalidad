import { ContentSection } from '../components/ContentSection';
import { MediaTextSection } from '../components/MediaTextSection';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Users } from 'lucide-react';

export function Teaching() {
  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-[#2b81e3] to-[#1d5fb8] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Affordances</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              What do we think about Multimodality and its affordances?
            </p>
          </motion.div>
        </div>
      </div>

      <ContentSection>
        <MediaTextSection
          media={
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/ZmtQZyLDnGM"
              title="Affordances"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          }
          title="Affordances"
          description="El marco de multiliteracidades nos permite plantearnos preguntas sobre las posibilidades que ofrecen los diferentes modos 
          para construir significado. Por ejemplo, la imagen puede mostrar detalles visuales que el habla no puede transmitir, 
          como la expresión facial o el entorno. El gesto puede complementar o modificar el significado de las palabras habladas.
           La multimodalidad nos ayuda a entender cómo estas combinaciones producen significados que no se pueden entender si 
           analizamos cada modo por separado. Al final, eso nos hace mejores profesores."
        />
      </ContentSection>

      <ContentSection background="gray">
        <MediaTextSection
          media={
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/l1W-gMbo8Kg"
              title="Las affordances no solamente aplican a cada modo en particular, sino también a nuestros contextos"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          }
          title="Las affordances no solamente aplican a cada modo en particular, sino también a nuestros contextos"
          description="Aunque la multimodalidad ofrece muchas posibilidades pedagógicas, es importante considerar
           cómo estas se manifiestan en nuestros contextos específicos. La forma en que utilizamos los modos puede variar
            según las condiciones sociales de nuestra audiencia, sus realidades culturales, sus necesidades y sus intereses. 
            Por ejemplo, en nuestra universidad, ¿cómo podríamos responder a la institucionalidad mientras integramos la multimodalidad?
             ¿Cómo podemos manejar la falta de recursos o espacios de enseñanza apropiados? "
          reverse
        />
      </ContentSection>
    </div>
  );
}
