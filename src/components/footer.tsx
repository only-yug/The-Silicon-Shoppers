import React from 'react';
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Mail,
    Phone,
    MapPin
} from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full py-12 md:py-16 mt-12 md:mt-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">

                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="text-xl md:text-2xl font-bold tracking-wide">
                                The Silicon Shoppers
                            </span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                            Your premier destination for the latest tech, gadgets, and silicon chips.
                            Powering your digital life with quality and speed.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4 md:mb-6">Support</h3>
                        <ul className="space-y-3 md:space-y-4 text-sm font-medium">
                            <li><a href="#" className="hover:text-blue-400 text-gray-400 transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-blue-400 text-gray-400 transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-blue-400 text-gray-400 transition-colors">Shipping & Returns</a></li>
                            <li><a href="#" className="hover:text-blue-400 text-gray-400 transition-colors">Warranty Policy</a></li>
                            <li><a href="#" className="hover:text-blue-400 text-gray-400 transition-colors">Track Order</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4 md:mb-6">Get in Touch</h3>
                        <ul className="space-y-3 md:space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-gray-700 mt-1 shrink-0" />
                                <span className="text-gray-400">123 Tech Valley Dr.<br />San Jose, CA 95110</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-gray-700 shrink-0" />
                                <span className="text-gray-400">+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-gray-700 shrink-0" />
                                <a href="mailto:support@siliconshoppers.com" className="text-gray-400 hover:text-blue-400 transition-colors break-all">
                                    support@siliconshoppers.com
                                </a>
                            </li>
                        </ul>

                        <div className="flex gap-4 mt-6 md:mt-8">
                            <SocialIcon icon={<Facebook size={20} />} />
                            <SocialIcon icon={<Twitter size={20} />} />
                            <SocialIcon icon={<Instagram size={20} />} />
                            <SocialIcon icon={<Linkedin size={20} />} />
                        </div>
                    </div>
                </div>
                
                <div className="border-t border-gray-200 mt-12 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} The Silicon Shoppers. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

// Helper component for social icons to keep code clean
const SocialIcon: React.FC<{ icon: React.ReactNode }> = ({ icon }) => {
    return (
        <a
            href="#"
            className="bg-gray-800 text-gray-400 p-2.5 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
        >
            {icon}
        </a>
    );
};

export default Footer;