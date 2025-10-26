import React from 'react';
import { Helmet } from 'react-helmet';

const Privacy = () => {
    return (

      <div>
        <Helmet>
          <title>
            Privacy Policy
          </title>

        </Helmet>


        <div>
            <div className="max-w-4xl mx-auto px-6 py-10">
  <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
  <p className="mb-4">
    At Tiny Treasure, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website or make a purchase.
  </p>

  <h2 className="text-xl font-semibold mb-2">Information We Collect</h2>
  <p className="mb-4">
    We collect personal information you provide when registering, making a purchase, or contacting us, including name, email, phone number, and shipping details.
  </p>

  <h2 className="text-xl font-semibold mb-2">How We Use Your Information</h2>
  <p className="mb-4">
    Your information is used to process orders, improve our services, provide customer support, and send updates or promotional offers. We do not share your personal data with third parties for marketing purposes.
  </p>

  <h2 className="text-xl font-semibold mb-2">Security</h2>
  <p>
    We implement appropriate security measures to protect your information. However, no online transmission can be guaranteed as 100% secure.
  </p>
</div>

        </div>
      </div>
        
    );
};

export default Privacy;