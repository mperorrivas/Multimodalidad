import { ContentSection } from '../components/ContentSection';
import { MediaTextSection } from '../components/MediaTextSection';
import { motion } from 'motion/react';

export function Publications() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Relationship between pedagogy and multimodality</h1>
            <p className="text-xl text-white/90 leading-relaxed">
             Discover how integrating multimodal approaches can transform educational 
             practices in meaningful ways.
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
              src="https://www.youtube.com/embed/UyrYxJlrQ4c"
              title="Publications"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          }
          title="Multiliteracies framework and teaching"
          description="If you want to pride yourself on teaching your students to communicate, you need to understand that communication is multimodal. The multiliteracies framework (Cope & Kalantzis, 2000) provides a way to understand how different modes work together to create meaning. It also helps us think about how to design learning experiences that take advantage of the affordances of different modes. For example, we can use images to show details that words cannot convey, or we can use gestures to complement or modify the meaning of spoken words. By understanding multimodality and the multiliteracies framework, we can become better teachers and help our students become better communicators."
        />
      </ContentSection>

      <ContentSection>
        <div className="flex flex-col items-center">
          <div className="prose prose-lg max-w-2xl w-full space-y-6">
            <h3 className="text-2xl font-bold text-black mb-4">Language teaching should not be only about language.</h3>
            
            <p className="text-gray-600 leading-relaxed text-justify">
In EFL, multimodality is relevant because it shifts the focus from “teaching only linguistic structures” to understanding communication as a social practice. This does not mean abandoning language, but rather recognizing that learning is supported by multiple modes and that, in real classrooms, meaning is constructed through the body, objects, space, and technologies. For this reason, multimodal pedagogies propose curricula, teaching, and assessment that pay attention to modes and their affordances: what each mode can best do to represent knowledge, guide attention, sustain participation, and support memory.            </p>

            <p className="text-gray-600 leading-relaxed text-justify">
              An additional reason for its relevance in EFL is that multimodal pedagogies can broaden participation and recognition, as they offer more than one way to express ideas (not only writing or speaking “perfectly”). Moreover, when combined with a critical perspective, they invite reflection on access, power, inequality, and social justice in the classroom: who has a voice, which modes are legitimized, which identities become visible, and which are left out. In short, multimodality in EFL is not simply “using videos” or “making posters”; it is about designing meaning-making experiences where modes are chosen for their pedagogical function, cultural value, and potential to include more learners.
            </p>

            <p className="text-gray-600 leading-relaxed text-justify">
              In practical learning terms, this approach is helpful because it enables a more holistic understanding of communication and provides clear support for different aspects of English. In grammar, modes such as on-screen writing and gesture can “make a structure visible” (for example, showing with the hand how a part of a sentence moves or changes function); in vocabulary, images, objects, iconic gestures, and visual context facilitate inference and memory; in pronunciation, audio and prosody (rhythm, stress, intonation) become more trainable when combined with guided repetition, visual support, and bodily awareness; in interaction, gaze, posture, and turn-taking help build shared attention, alignment, and understanding; and in interculturality, working with songs, videos, memes, or narratives allows for discussion of meanings, identities, and values from a critical and contextualized perspective. In terms of affordances, gesture helps to point, emphasize, represent relationships, and guide attention; images provide immediate context, allow comparison and categorization, and activate quick interpretations; audio contributes key information about pronunciation, emotion, and style, and supports memory through rhythm and repetition; and space (whether physical or digital) organizes participation, proximity/distance, visual focus, and pathways of attention, directly influencing how students understand and respond during the lesson.
            </p>
          </div>
        </div>
      </ContentSection>
    </div>
  );
}
