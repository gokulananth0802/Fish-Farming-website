import { MessageCircle } from 'lucide-react';
import { settings } from '../../data/seedData';

export default function WhatsAppFAB() {
  return (
    <a
      href={`https://wa.me/${settings.whatsapp}?text=Hi! I'd like to know more about your products.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} className="group-hover:rotate-12 transition-transform" />
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-white text-gray-800 text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us
      </span>
    </a>
  );
}
