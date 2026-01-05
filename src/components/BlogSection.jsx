import React from 'react';
import { Calendar, FolderOpen, ArrowRight } from 'lucide-react';

const blogs = [
  {
    id: 1,
    date: '22 AUG 2021',
    category: 'TIPS & TRICKS',
    title: 'Top 10 casual look ideas to dress up your kids',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit neque dolor morbi...',
    image: '/images/blog1.jpg' // Replace with your image
  },
  {
    id: 2,
    date: '25 AUG 2021',
    category: 'TRENDING',
    title: 'Latest trends of wearing street wears supremely',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit neque dolor morbi...',
    image: '/images/blog2.jpg'
  },
  {
    id: 3,
    date: '28 AUG 2021',
    category: 'INSPIRATION',
    title: '10 Different Types of comfortable clothes ideas for women',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit neque dolor morbi...',
    image: '/images/blog3.jpg'
  }
];

const RecentBlogSection = () => {
  return (
    <section className="w-full py-16 px-6 md:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-12 border-b border-gray-100 pb-4">
          <h2 className="text-3xl md:text-4xl font-normal text-slate-600">
            Our Recent Blog
          </h2>
          <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Read All Articles <ArrowRight size={16} />
          </button>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog) => (
            <article key={blog.id} className="group cursor-pointer">
              
              {/* Image Container */}
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden mb-6 bg-gray-100">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Meta Data */}
              <div className="flex items-center gap-6 mb-4">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 tracking-wider">
                  <Calendar size={14} className="text-slate-300" />
                  {blog.date}
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 tracking-wider">
                  <FolderOpen size={14} className="text-slate-300" />
                  {blog.category}
                </div>
              </div>

              {/* Text Content */}
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-medium text-slate-700 leading-snug group-hover:text-slate-700 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                  {blog.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentBlogSection;