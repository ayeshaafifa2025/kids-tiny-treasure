import React from 'react';
import { Helmet } from 'react-helmet';

const Contact = () => {
    return (


    <div> <Helmet>
          <title>
            Contact us page
          </title>
        </Helmet>


        <div>
            <div className="max-w-4xl mx-auto px-6 py-10">
  <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
  <p className="mb-4">
    Have questions or need assistance? We’d love to hear from you! Our friendly support team is here to help you with anything from product inquiries to order support.
  </p>

  <h2 className="text-xl font-semibold mb-2">Customer Service</h2>
  <p className="mb-2">Email: support@tinytreasure.com</p>
  <p className="mb-2">Phone: +8801715-******</p>
  <p className="mb-2">Address: House #12, Road #5, Banani, Dhaka-1213, Bangladesh
 </p>

  <h2 className="text-xl font-semibold mb-2 mt-6">Business Hours</h2>
  <p>Monday – Friday: 9:00 AM – 6:00 PM</p>
  <p>Saturday: 10:00 AM – 4:00 PM</p>
  <p>Sunday: Closed</p>
</div>

        </div>
        
        
        </div>
        
    );
};

export default Contact;