import { MapPin, Phone, Mail, Clock, UsersRound, Linkedin, Facebook, Instagram, Youtube } from "lucide-react";

const Contact = () => {
  return (
    <div className="w-full">
      {/* Banner Section */}
      <section
        className="relative w-full h-[400px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(contact-bg.png)` }}
      >
        <div className="absolute inset-0 bg-[#005b8f]/60"></div>
        <div className="relative text-center text-white px-4">
          <h1 className="text-[60px] font-bold leading-tight mb-4 drop-shadow-lg">
            Connecting Dreams
          </h1>
          <p className="text-[22px] font-semibold drop-shadow">
            Contact us Today!
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">
              Your Perfect Dreams Start with a Conversation!
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block mb-1 text-sm font-medium">Full Name*</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Phone Number*</label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Email Address*</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Enter Your message</label>
                <textarea
                  rows="4"
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 text-white py-2 px-6 rounded-md mt-2"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>

              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <MapPin className="text-blue-700 mt-1 w-10 h-10" />
                  <p>
                    <strong>Address</strong><br />
                    Magizh Builders, Ground Floor No. 5 Bishop Wallers Avenue, Mylapore, Chennai-600004, Tamil Nadu
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="text-blue-700 mt-1 w-4 h-4" />
                  <p>
                    <strong>Phone</strong><br />
                    +91 123 456 789
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <Mail className="text-blue-700 mt-1 w-4 h-4" />
                  <p>
                    <strong>Email</strong><br />
                    magizhbuilders@gmail.com
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <Clock className="text-blue-700 mt-1 w-4 h-4" />
                  <p>
                    <strong>Business Hours</strong><br />
                    Mon-Sat<br />
                    10:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Connect with us</h3>
              <div className="flex items-center gap-4">
                <a href="#" className="text-blue-700 hover:text-blue-900"><Linkedin size={20} /></a>
                <a href="#" className="text-blue-700 hover:text-blue-900"><Instagram size={20} /></a>
                <a href="#" className="text-blue-700 hover:text-blue-900"><Facebook size={20} /></a>
                <a href="#" className="text-blue-700 hover:text-blue-900"><Youtube size={20} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;