
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LegalPage: React.FC = () => {
  const { page } = useParams<{ page: string }>();

  const getContent = () => {
    switch (page) {
      case 'dmca':
        return {
          title: 'DMCA Notice',
          content: 'LUXFLIX is an online service provider as defined in the Digital Millennium Copyright Act. We provide legal copyright owners with the ability to self-publish on the internet by uploading, storing and displaying various media. We do not monitor, screen or otherwise review the media which is uploaded to our servers by users of the service. We take copyright violation very seriously and will vigorously protect the rights of legal copyright owners. If you are the copyright owner of content which appears on the LUXFLIX website and you did not authorize the use of the content you must notify us in writing in order for us to identify the allegedly infringing content and take action.'
        };
      case 'privacy':
        return {
          title: 'Privacy Policy',
          content: 'At LUXFLIX, accessible from luxflix.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by LUXFLIX and how we use it. If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us. This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in LUXFLIX. This policy is not applicable to any information collected offline or via channels other than this website.'
        };
      case 'disclaimer':
        return {
          title: 'Disclaimer',
          content: 'All the information on this website - luxflix.com - is published in good faith and for general information purpose only. LUXFLIX does not make any warranties about the completeness, reliability and accuracy of this information. Any action you take upon the information you find on this website (LUXFLIX), is strictly at your own risk. LUXFLIX will not be liable for any losses and/or damages in connection with the use of our website. From our website, you can visit other websites by following hyperlinks to such external sites. While we strive to provide only quality links to useful and ethical websites, we have no control over the content and nature of these sites.'
        };
      default:
        return { title: 'Legal Information', content: 'Page not found.' };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-4 md:px-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors mb-10 font-bold uppercase tracking-widest text-sm">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        <h1 className="text-4xl md:text-6xl font-netflix mb-12 text-red-600">{title}</h1>
        <div className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10 text-gray-300 leading-relaxed text-lg space-y-6">
          <p>{content}</p>
          <p>If you have any questions, please contact our support team via Telegram.</p>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
