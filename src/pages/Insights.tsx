import React, { useEffect } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { BookOpen, TrendingUp, Lightbulb, ArrowRight, FileText } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import CTASection from '../components/CTASection';

const Insights = () => {
    const heroAnimation = useScrollAnimation();
    const topicsAnimation = useScrollAnimation();
    const reportAnimation = useScrollAnimation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [activeTab, setActiveTab] = React.useState('insights');

    const topics = [
        {
            title: "Scaling Artisanal Chocolates for Retail",
            category: "Case Study",
            description: "How boutique chocolate brands can increase production capacity by up to 300% without compromising on handcrafted quality or signature flavor profiles.",
            icon: TrendingUp,
            readTime: "8 min read",
            image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop"
        },
        {
            title: "Cost Optimization in Gum Manufacturing",
            category: "Whitepaper",
            description: "Exploring advanced strategies for reducing waste, improving base texture consistency, and cutting energy costs in large-scale gum and chewing confections production.",
            icon: BookOpen,
            readTime: "12 min read",
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop"
        },
        {
            title: "Greenfield Projects: Pitfalls to Avoid",
            category: "Market Trend Report",
            description: "A comprehensive guide on establishing new confectionery manufacturing facilities from scratch, covering layout planning, machinery sourcing, and compliance.",
            icon: Lightbulb,
            readTime: "15 min read",
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop"
        }
    ];

    return (
        <div className="min-h-screen bg-[#F7EFE6] font-sans selection:bg-[#9B2335] selection:text-white">
            <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-[#1A1A1A]">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1440&h=600&fit=crop"
                        alt="Insights Hero Background"
                        className="w-full h-full object-cover object-center opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>
                </div>

                <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div
                        ref={heroAnimation.ref}
                        className={`max-w-3xl transition-all duration-1000 ${heroAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8C5B0] bg-opacity-20 border border-[#E8C5B0] border-opacity-30 mb-6">
                            <FileText className="w-4 h-4 text-[#E8C5B0] mr-2" />
                            <span className="text-[#E8C5B0] text-sm font-medium tracking-wider uppercase">Knowledge Hub</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            Industry <span className="text-[#E8C5B0]">Insights</span>
                        </h1>
                        <p className="text-xl text-gray-300 border-l-4 border-[#9B2335] pl-4">
                            Explore our case studies, whitepapers, and market trend reports to stay ahead in the confectionery industry.
                        </p>
                    </div>
                </div>
            </div>

            {/* Recent Topics */}
            <div className="py-20 bg-[#F7EFE6]">
                <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
                    <div
                        ref={topicsAnimation.ref}
                        className={`text-center mb-16 transition-all duration-1000 ${topicsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Recent Topics</h2>
                        <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">
                            Dive into our latest thoughts, research, and analysis on the most pressing challenges in confectionery manufacturing.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {topics.map((topic, index) => (
                            <div
                                key={index}
                                className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full ${topicsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                style={{ animationDelay: topicsAnimation.isVisible ? `${index * 200}ms` : '0ms' }}
                            >
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={topic.image}
                                        alt={topic.title}
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                    />
                                </div>
                                <div className="p-8 flex-grow">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-12 h-12 bg-[#E8C5B0] bg-opacity-30 rounded-lg flex items-center justify-center">
                                            <topic.icon className="text-[#9B2335] w-6 h-6" />
                                        </div>
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9B2335] bg-[#F7EFE6] px-3 py-1 rounded-full">
                                            {topic.category}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#381E1F] mb-3 leading-snug">{topic.title}</h3>
                                    <p className="text-[#6A4E42] mb-6">{topic.description}</p>
                                </div>
                                <div className="px-8 py-5 border-t border-gray-100 bg-gray-50 flex justify-between items-center mt-auto">
                                    <span className="text-sm font-medium text-gray-500">{topic.readTime}</span>
                                    <button className="text-[#9B2335] font-semibold flex items-center group hover:text-[#381E1F] transition-colors cursor-pointer">
                                        Read More
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <CTASection setActiveTab={setActiveTab} />
            <Footer />
        </div>
    );
};

export default Insights;
