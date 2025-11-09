import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-green-700 text-white shadow-md">
      <h1 className="text-2xl font-bold">Gabe's Lawn & Detail</h1>
      <div className="space-x-6">
        <Link to="/" className="hover:text-yellow-300">About</Link>
        <Link to="/contact" className="hover:text-yellow-300">Contact</Link>
      </div>
    </nav>
  );
}

function About() {
  const services = [
    {
      title: 'Lawn Care',
      description: 'Professional mowing, edging, trimming, and cleanup for a perfect yard.',
      images: [
        '/images/lawn1.jpg',
        '/images/lawn2.jpg',
        '/images/lawn3.jpg'
      ]
    },
    {
      title: 'Auto Detailing',
      description: 'Full interior and exterior detailing services with attention to every detail.',
      images: [
        '/images/detail1.jpg',
        '/images/detail2.jpg',
        '/images/detail3.jpg'
      ]
    }
  ];

  return (
    <div className="p-6">
      <h1 className="text-4xl text-green-600 font-bold text-center">Tailwind is Working!</h1>
      <motion.h2 className="text-3xl font-semibold text-center mb-8" initial={{opacity: 0}} animate={{opacity: 1}}>Our Services</motion.h2>
      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <motion.div key={index} className="bg-white rounded-2xl shadow-lg p-4" whileHover={{scale: 1.03}}>
            <h3 className="text-xl font-bold mb-2 text-green-800">{service.title}</h3>
            <p className="mb-4 text-gray-700">{service.description}</p>
            <div className="grid grid-cols-3 gap-2">
              {service.images.map((src, i) => (
                <img key={i} src={src} alt={service.title} className="rounded-xl w-full h-32 object-cover" />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:gabeisaacp007@gmail.com?subject=Message from ${formData.name}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-3xl font-semibold text-center mb-6">Contact Us</h2>
      <div className="text-center mb-4 text-gray-700">
        <p>📞 (555) 123-4567</p>
        <p>📧 gabeisaacp007@gmail.com</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl shadow-lg">
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="w-full border rounded-lg p-2" />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required className="w-full border rounded-lg p-2" />
        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" required className="w-full border rounded-lg p-2 h-32"></textarea>
        <button type="submit" className="w-full bg-green-700 text-white p-2 rounded-lg hover:bg-green-800">Send Message</button>
      </form>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}
