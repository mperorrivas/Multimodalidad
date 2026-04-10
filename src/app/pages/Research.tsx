import { ContentSection } from '../components/ContentSection';
import { MediaTextSection } from '../components/MediaTextSection';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import image2 from '../media/2.png';
import image5 from '../media/5.png';
import { motion } from 'motion/react';

export function Research() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Multimodality</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              What is it? Definition, key concepts, and research.
            </p>
          </motion.div>
        </div>
      </div>

      <ContentSection>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-8">
           Esta sección de la página busca ofrecer una visión general de la multimodalidad. Si lo vemos de manera superficial y vacía, es sencillo decir que la multimodalidad es usar videos e imagenes en clase. No obstante, hay que entender la multimodalidad como un fenómeno social, porque pasa. No es posible que alguno de nosotros sea monomodal, es decir, que solo use un modo para comunicarse. La multimodalidad es un campo de estudio, porque hay que estudiarla para entenderla. Y la multimodalidad es un enfoque metodológico de investigación, porque es una manera de investigar la comunicación y el significado.
          </p>
        </div>
      </ContentSection>

      <ContentSection>
        <MediaTextSection
          media={
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/8Rc0kPVgYu0"
              title="¿Qué es la multimodalidad?"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          }
          title="Definición"
          description="La multimodalidad surge, precisamente, para explicar cómo estas combinaciones producen significados que no se pueden entender si analizamos cada modo por separado. (Bezemer & Jewitt, 2018; Jewitt et al., 2016; Kress, 2012; Norris, 2020).
"
        />
      </ContentSection>

      <ContentSection>
        <MediaTextSection
          media={
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/8iVPp3Ofm2o"
              title="¿Qué es un modo? ¿Qué es un recurso semiótico?"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          }
          title="¿Qué es un modo? ¿Qué es un recurso semiótico?"
          description=" Los conceptos de modo y recurso semiótico pueden llegar a ser confusos debido a la aparente ausencia de límites claros entre sí. No obstante, siempre y cuando tengamos nuestra propia denominación clara, no tendremos ningún problema en términos de investigación. "
          reverse
        />
      </ContentSection>

       <ContentSection>
        <MediaTextSection
          media={
            <img 
              src={image2} 
              alt="Resumen de conceptos clave" 
              className="w-full h-full object-cover rounded-lg"
            />
          }
          title="Resumen de conceptos clave"
          description="En resumen, para entender la multimodalidad, es necesario entender qué es un modo, qué es un recurso semiótico, en qué momentos algún modo comunica más que otros y cómo se relacionan los modos entre sí. La imagen se hizo con Napkin. "
          reverse
        />
      </ContentSection>

      <ContentSection background="gray" title="Investigación en multimodalidad">
        <div className="flex flex-col items-center">
          <img 
            src={image5} 
            alt="Investigación en multimodalidad" 
            className="w-2/3 max-w-2xl rounded-lg mb-8"
          />
          <div className="prose prose-lg max-w-2xl w-full space-y-6">
            <h3 className="text-2xl font-bold text-black mb-4">Enfoques de investigación en Multimodalidad</h3>
            <p className="text-gray-600 leading-relaxed text-justify">
              En clase, trabajamos con tres grandes tradiciones que se han expandido hacia lo multimodal: Conversation Analysis (CA), 
              Systemic Functional Multimodal Discourse Analysis (SF-MDA) y enfoques de base sociosemiótica, 
              además de marcos específicos como Multimodal (Inter)action Analysis (MIA). 
              En CA, la investigación se apoya en microanálisis de interacción natural y en transcripción muy detallada, 
              y ha evolucionado para incluir capas multimodales como mirada, gesto y postura.
              </p>

            <p className="text-gray-600 leading-relaxed text-justify">
              En SF-MDA, la meta es describir cómo los modos realizan metafunciones (ideacional, interpersonal y textual) 
              y cómo se organizan en redes de significado e intersemiosis. El análisis suele partir de artefactos 
              (textos impresos, materiales, videos, páginas web) y avanza mediante visionados iterativos, clasificación 
              de modos y organización de relaciones entre ellos; a veces se apoya en software para anotar y 
              construir capas de análisis.
              </p>

            <p className="text-gray-600 leading-relaxed text-justify">
              En MIA, el foco está en la acción mediada y en cómo acciones de alto nivel 
              (como una actividad de clase) se construyen con acciones de bajo nivel 
              (mirar, señalar, inclinarse, escribir, hablar). MIA propone procedimientos 
              de transcripción que foreground human action con capturas, flechas, círculos
              y marcas temporales, y usa conceptos como densidad modal e intensidad modal
              para describir qué modos pesan más en cada momento.
            </p>

            <h3 className="text-2xl font-bold text-black mb-4 mt-8">Sobre las transcripciones</h3>
            <p className="text-gray-600 leading-relaxed">
              Debido a la naturaleza de la multimodalidad, las transcripciones no pueden limitarse a palabras.  
              Las lecturas muestran que muchas investigaciones incorporan transcripciones 
              enriquecidas con capas de gesto, mirada, postura, movimiento y uso de objetos, 
              porque esos recursos son parte del significado.
            </p>
          </div>
        </div>
      </ContentSection>

      <ContentSection>
        <MediaTextSection
          media={
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/xqz6bMgNdGU"
              title="Sobre las transcripciones"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          }
          title="Ejemplo de una interacción que se puede analizar"
          description=" En realidad, cualquier interacción es un buen ejemplo de algo que se puede analizar desde la multimodalidad. 
                        No obstante, en este caso, sería interesante explorar el rol de las manos de Gojo en la explicación que le hace a Yuji. 
                        De igual manera, se puede pensar en identificar de qué manera el sonido interactúa con las elecciones artísticas de 
                        dibujo para enfatizar los conceptos de energía maldita y técnica maldita. Incluso, si se quisiera analizar, se podría analizar 
                        la incidencia de los colores de la habitación en la construcción de significado."
          reverse
        />
      </ContentSection>
    </div>
  );
}
