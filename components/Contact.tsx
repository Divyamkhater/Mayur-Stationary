
import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

const Contact: React.FC = () => {
  // Encoded address for the map
  const address = "Mayur Stationery, 9th A Main Rd, Hoysala Nagar, Indiranagar, Bengaluru, Karnataka 560038";
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <section id="contact" className="py-20 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl mb-8">Visit Our Store</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-blue-800/50 transition-colors">
                <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-orange-400">Address</h4>
                  <p className="text-blue-100 leading-relaxed">
                    Mayur Stationery<br />
                    #805, 9th A Main Rd,<br />
                    Near Nagarjuna Hotel,<br />
                    Indiranagar, Bengaluru, Karnataka 560038
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-blue-800/50 transition-colors">
                <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-orange-400">Contact</h4>
                  <p className="text-blue-100">
                    <a href="tel:+919844416436" className="hover:text-white transition-colors">+91 98444 16436</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-blue-800/50 transition-colors">
                <div className="bg-orange-500 p-3 rounded-lg flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-orange-400">Store Hours</h4>
                  <p className="text-blue-100 italic">Mon - Sat: 9:30 AM - 9:00 PM</p>
                  <p className="text-blue-100 italic">Sun: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1"
              >
                <Navigation size={20} />
                Get Directions
              </a>
            </div>
          </div>

          <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white/5">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mayur Stationery Location"
              className="grayscale-[20%] contrast-[110%]"
            ></iframe>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border border-white flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-xs font-bold text-blue-900">OPEN NOW</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
