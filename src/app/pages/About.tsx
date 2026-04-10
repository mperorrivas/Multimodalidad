import { ContentSection } from '../components/ContentSection';
import { MediaTextSection } from '../components/MediaTextSection';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import image3 from '../media/3.png';
import image4 from '../media/4.png';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Linkedin, Twitter } from 'lucide-react';

export function About() {
  const timeline = [
    { year: '2020', event: 'Joined University as Assistant Professor' },
    { year: '2021', event: 'Received Early Career Research Award' },
    { year: '2022', event: 'Published breakthrough study in leading journal' },
    { year: '2023', event: 'Promoted to Associate Professor' },
    { year: '2024', event: 'Launched international collaborative research initiative' },
    { year: '2025', event: 'Awarded prestigious research fellowship' },
  ];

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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">About</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Learn more about our background, expertise, and commitment to academic excellence.
            </p>
          </motion.div>
        </div>
      </div>

      <ContentSection>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <img 
              src={image3} 
              alt="Profile photo" 
              className="w-full rounded-lg"
            />

            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3 text-gray-600">
                <Mail size={20} className="text-[#2b81e3]" />
                <span className="text-sm">mayra.pereira@correounivalle.edu.co</span>

              </div>
              
              <div className="flex items-center space-x-3 text-gray-600">
                <MapPin size={20} className="text-[#2b81e3]" />
                <span className="text-sm">Universidad del Valle</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-black mb-6">Biography</h2>
            <div className="prose prose-lg max-w-none space-y-4">
              <p className="text-gray-600 leading-relaxed text-justify">
                Mayra Alejandra Pereira is a dedicated foreign languages educator with expertise in English and French teaching 
                across diverse educational contexts. She holds a Bachelor’s degree in Foreign Languages (English-French) from 
                Universidad del Valle, and her professional interests center on language teaching, pedagogical guidance, English 
                for Academic Purposes, and the development of supportive learning environments that strengthen students’ confidence, 
                autonomy, and communicative abilities.
              </p>
              <p className="text-gray-600 leading-relaxed text-justify">
                Throughout her teaching career, Mayra has worked with learners from basic to advanced levels in universities, 
                language institutes, and educational support projects. Her experience includes teaching and accompanying 
                postgraduate and master’s students at Universidad del Valle, teaching English courses at Instituto Learn 
                English, and supporting public-school English teachers in Cali through the SEM Project. She has also 
                contributed to academic coordination and language-learning support initiatives through her work with RedCAAL, 
                where she assisted in program organization, teacher and student induction, and ESP-related activities.

              </p>
              <p className="text-gray-600 leading-relaxed text-justify">
                In addition to her classroom experience, Mayra is deeply committed to student growth and pedagogical leadership.
                 She is recognized for her positive attitude toward teaching, her sense of ethics, responsibility, and 
                 organization, and her interest in fostering coexistence, trust, and self-esteem in her students. 
                 Her profile reflects a strong commitment to human development and to creating meaningful learning 
                 experiences while also supporting academic work from a pedagogical perspective.

              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-black mb-2">Education</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Currently an M.A. student in Universidad del Valle</li>
                  <li>B.A., Foreign Languages Teaching, Universidad del Valle, 2018</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-black mb-2">Research Interests</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Pedagogical guidance</li>
                  <li>English for Academic Purposes</li>
                  <li>Language Learning Environments</li>
                  <li>Student-Centered Learning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <img 
              src={image4} 
              alt="Profile photo" 
              className="w-full rounded-lg"
            />

            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3 text-gray-600">
                <Mail size={20} className="text-[#2b81e3]" />
                <span className="text-sm">mperor.rivas@correounivalle.edu.co</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <MapPin size={20} className="text-[#2b81e3]" />
                <span className="text-sm">Universidad del Valle</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-black mb-6">Biography</h2>
            <div className="prose prose-lg max-w-none space-y-4">
              <p className="text-gray-600 leading-relaxed text-justify">
                Mperor Manyeleti Rivas is a dedicated foreign languages educator with expertise in English and French teaching across 
                diverse educational contexts. He holds a Bachelor’s degree in Foreign Languages (English-French) from Universidad del 
                Valle, and his professional interests center on anti racist pedagogies, popular culture, AI integration in language teaching, L2 writing, identity,
                 and the development of supportive learning environments that strengthen students’ confidence, autonomy, 
                 and communicative abilities.              </p>
              <p className="text-gray-600 leading-relaxed text-justify">
                Throughout his career, Mperor has worked with students in the beginning stages of their language learning process, 
                as well as teenagers in Univalle's CLC. His experience includes 6 years of tutoring experience as part of GRACA, a student and teacher 
                support group in Universidad del Valle. This group aims to support students and teachers in their academic work from
                an interdisciplinary perspective, through writing, speaking, and reading. 

              </p>
              <p className="text-gray-600 leading-relaxed text-justify">
                His vision of teaching is closely connected to his philosophy of life. 
                He believes that one person’s interest in something can create change, however small. His goal 
                as a teacher is to inspire questions in his students that allow them to reflect on their lives from
                 different perspectives. 

              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-black mb-2">Education</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Currently an M.A. student in Universidad del Valle</li>
                  <li>B.A., Foreign Languages Teaching, Universidad del Valle, 2023</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-black mb-2">Research Interests</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Anti Racist Pedagogy</li>
                  <li>L2 Writing </li>
                  <li>Identity</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </ContentSection>
    </div>
  );
}
