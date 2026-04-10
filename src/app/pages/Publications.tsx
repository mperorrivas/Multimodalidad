import { ContentSection } from '../components/ContentSection';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { motion } from 'motion/react';
import { ExternalLink, FileText } from 'lucide-react';

export function Publications() {
  const publications = [
    {
      title: 'Advanced Methods in Computational Analysis',
      journal: 'Journal of Academic Research',
      year: '2026',
      authors: 'Author A., Author B., Author C.',
    },
    {
      title: 'Theoretical Framework for Interdisciplinary Studies',
      journal: 'International Review of Scholarship',
      year: '2025',
      authors: 'Author A., Author D.',
    },
    {
      title: 'Empirical Investigations in Modern Academia',
      journal: 'Quarterly Journal of Research',
      year: '2025',
      authors: 'Author B., Author C., Author E.',
    },
    {
      title: 'Innovation and Practice: A Comprehensive Survey',
      journal: 'Academic Press',
      year: '2024',
      authors: 'Author A., Author C.',
    },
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Publications</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Peer-reviewed articles, conference papers, and scholarly contributions advancing
              academic discourse.
            </p>
          </motion.div>
        </div>
      </div>

      <ContentSection>
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-gray-600 leading-relaxed">
            Our work has been published in leading academic journals and presented at major
            international conferences. Each publication represents rigorous peer review and
            contributes to the advancement of knowledge in our field.
          </p>
        </div>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white rounded-lg border border-gray-200 hover:border-[#2b81e3] hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-black mb-2">{pub.title}</h3>
                  <p className="text-sm text-gray-600 mb-1">{pub.authors}</p>
                  <p className="text-sm text-gray-500 italic">
                    {pub.journal}, {pub.year}
                  </p>
                </div>
                <button className="ml-4 p-2 text-[#2b81e3] hover:bg-blue-50 rounded-lg transition-colors">
                  <ExternalLink size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </ContentSection>

      <ContentSection background="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-black mb-6">Featured Publication</h2>
            <MediaPlaceholder
              type="image"
              aspectRatio="square"
              caption="Cover image of featured publication"
            />
          </div>

          <div>
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-3 mb-6">
                <FileText className="w-8 h-8 text-[#2b81e3]" />
                <h3 className="text-2xl font-bold text-black">Latest Work</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our most recent publication explores innovative methodologies and presents
                groundbreaking findings that challenge conventional understanding. This work has
                been well-received by the academic community and opens new avenues for future
                research.
              </p>
              <button className="inline-flex items-center px-6 py-3 bg-[#2b81e3] text-white font-medium rounded-lg hover:bg-[#2470cc] transition-colors">
                Read Full Paper
                <ExternalLink className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection>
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
      </ContentSection>
    </div>
  );
}
