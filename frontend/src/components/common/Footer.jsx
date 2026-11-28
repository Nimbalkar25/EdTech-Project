import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaGoogle, FaTwitter, FaYoutube } from 'react-icons/fa';

const FooterLink2 = [
  {
    title: 'Subjects',
    links: [
      { title: 'AI', link: '/ai' },
      { title: 'Cloud Computing', link: '/cloud-computing' },
      { title: 'Code Foundations', link: '/code-foundations' },
      { title: 'Computer Science', link: '/computer-science' },
      { title: 'Cybersecurity', link: '/cybersecurity' },
      { title: 'Data Analytics', link: '/data-analytics' },
      { title: 'Data Science', link: '/data-science' },
      { title: 'Data Visualization', link: '/data-visualization' },
      { title: 'Developer Tools', link: '/developer-tools' },
      { title: 'DevOps', link: '/devops' },
      { title: 'Game Development', link: '/game-development' },
      { title: 'IT', link: '/it' },
      { title: 'Machine Learning', link: '/machine-learning' },
      { title: 'Math', link: '/math' },
      { title: 'Mobile Development', link: '/mobile-development' },
      { title: 'Web Design', link: '/web-design' },
      { title: 'Web Development', link: '/web-development' },
    ],
  },
  {
    title: 'Languages',
    links: [
      { title: 'Bash', link: '/bash' },
      { title: 'C', link: '/c' },
      { title: 'C++', link: '/c++' },
      { title: 'C#', link: '/csharp' },
      { title: 'Go', link: '/go' },
      { title: 'HTML & CSS', link: '/html-css' },
      { title: 'Java', link: '/java' },
      { title: 'JavaScript', link: '/javascript' },
      { title: 'Kotlin', link: '/kotlin' },
      { title: 'PHP', link: '/php' },
      { title: 'Python', link: '/python' },
      { title: 'R', link: '/r' },
      { title: 'Ruby', link: '/ruby' },
      { title: 'SQL', link: '/sql' },
      { title: 'Swift', link: '/swift' },
    ],
  },
  {
    title: 'Career building',
    links: [
      { title: 'Career paths', link: '/career-paths' },
      { title: 'Career services', link: '/career-services' },
      { title: 'Interview prep', link: '/interview-prep' },
      { title: 'Professional certification', link: '/professional-certification' },
      { title: '-', link: '/hi' },
      { title: 'Full Catalog', link: '/full-catalog' },
      { title: 'Beta Content', link: '/beta-content' },
    ],
  },
];

const Resources = [
  'Articles',
  'Blog',
  'Chart Sheet',
  'Code challenges',
  'Docs',
  'Projects',
  'Videos',
  'Workspaces',
];

const Plans = ['Paid memberships', 'For students', 'Business solutions'];
const Community = ['Forums', 'Chapters', 'Events'];
const BottomFooter = ['Privacy Policy', 'Cookie Policy', 'Terms'];

const Footer = () => {
  return (
    <footer className="bg-[#161D29] text-[#6E727F] border-t border-[#2C333F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-6 pt-10 sm:pt-14 pb-8 sm:pb-10">
        {/* Top Section: 2 Halves Separated by Responsive Divider */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-[#2C333F]">
          
          {/* Left Half: Company, Resources, Support, Plans, Community */}
          <div className="w-full lg:w-[50%] grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 pb-8 border-b border-[#2C333F] lg:pb-0 lg:border-b-0 lg:pr-8 lg:border-r lg:border-[#2C333F]">
            {/* Column 1: Logo + Company + Socials (Spans full width on small phones, 1 col on sm+) */}
            <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
              <Link to="/" className="flex items-center gap-2 mb-1 w-fit">
                <span className="h-7 w-7 rounded-full bg-[#DBDDEA] text-[#161D29] font-extrabold text-lg flex items-center justify-center shrink-0">
                  P
                </span>
                <span className="text-[#DBDDEA] font-bold text-xl tracking-tight">
                  Pratik
                </span>
              </Link>

              <h3 className="text-[#AFB2BF] font-semibold text-[15px] sm:text-[16px]">
                Company
              </h3>
              <ul className="flex flex-wrap sm:flex-col gap-x-5 gap-y-2 text-[14px]">
                {['About', 'Careers', 'Affiliates'].map((item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase()}`}
                      className="hover:text-[#DBDDEA] transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Social Icons */}
              <div className="flex items-center gap-4 text-lg text-[#6E727F] mt-2">
                <a href="#facebook" aria-label="Facebook" className="hover:text-[#DBDDEA] transition-colors">
                  <FaFacebook />
                </a>
                <a href="#google" aria-label="Google" className="hover:text-[#DBDDEA] transition-colors">
                  <FaGoogle />
                </a>
                <a href="#twitter" aria-label="Twitter" className="hover:text-[#DBDDEA] transition-colors">
                  <FaTwitter />
                </a>
                <a href="#youtube" aria-label="YouTube" className="hover:text-[#DBDDEA] transition-colors">
                  <FaYoutube />
                </a>
              </div>
            </div>

            {/* Column 2: Resources + Support */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[#AFB2BF] font-semibold text-[15px] sm:text-[16px]">
                Resources
              </h3>
              <ul className="flex flex-col gap-2 text-[14px]">
                {Resources.map((item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="hover:text-[#DBDDEA] transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="text-[#AFB2BF] font-semibold text-[15px] sm:text-[16px] mt-4">
                Support
              </h3>
              <Link
                to="/help-center"
                className="text-[14px] hover:text-[#DBDDEA] transition-colors duration-200 w-fit"
              >
                Help Center
              </Link>
            </div>

            {/* Column 3: Plans + Community */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[#AFB2BF] font-semibold text-[15px] sm:text-[16px]">
                Plans
              </h3>
              <ul className="flex flex-col gap-2 text-[14px]">
                {Plans.map((item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="hover:text-[#DBDDEA] transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="text-[#AFB2BF] font-semibold text-[15px] sm:text-[16px] mt-4">
                Community
              </h3>
              <ul className="flex flex-col gap-2 text-[14px]">
                {Community.map((item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase()}`}
                      className="hover:text-[#DBDDEA] transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Half: Subjects, Languages, Career building */}
          <div className="w-full lg:w-[50%] grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 lg:pl-2">
            {FooterLink2.map((section) => (
              <div key={section.title} className="flex flex-col gap-3">
                <h3 className="text-[#AFB2BF] font-semibold text-[15px] sm:text-[16px]">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2 text-[14px]">
                  {section.links.map((item, idx) => (
                    <li key={idx}>
                      {item.title === '-' ? (
                        <span className="text-[#6E727F] select-none">-</span>
                      ) : (
                        <Link
                          to={item.link}
                          className="hover:text-[#DBDDEA] transition-colors duration-200"
                        >
                          {item.title}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] sm:text-[14px] text-[#838894]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-2">
            {BottomFooter.map((item, index) => (
              <Link
                key={item}
                to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-3 first:pl-0 hover:text-[#DBDDEA] transition-colors duration-200 ${
                  index !== BottomFooter.length - 1 ? 'border-r border-[#2C333F]' : ''
                }`}
              >
                {item}
              </Link>
            ))}
          </div>

          <p className="text-center sm:text-right">
            Made with <span className="text-[#EF476F]">♥</span> CodeHelp © 2023 Pratik
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;