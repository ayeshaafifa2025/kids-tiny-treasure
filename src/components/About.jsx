import React from 'react';
import { Helmet } from 'react-helmet';

const About = () => {
    return (

      <div>
        <Helmet>
          <title>
            About us page
          </title>
        </Helmet>
 <div>
            <div className="max-w-4xl mx-auto px-6 py-10">
  <h1 className="text-3xl font-bold mb-6">About Tiny Treasure</h1>
  <p className="mb-4">
    Welcome to <strong>Tiny Treasure</strong>, your number one source for high-quality, safe, and fun toys for children of all ages. We’re dedicated to providing you the very best toys, with a focus on safety, learning, and creativity.
  </p>
  <p className="mb-4">
    Our mission is to spark imagination and joy in every child. From educational toys to fun playsets, we carefully curate each product to ensure it’s engaging, safe, and suitable for the developmental stages of your little ones.
  </p>
  <p className="mb-4">
    Founded in 2023, Tiny Treasure has quickly become a trusted name for parents looking for reliable toys that entertain and educate. Our team is passionate about child development and strives to bring happiness and learning together in one place.
  </p>
  <p>
    Thank you for choosing Tiny Treasure. We hope our toys inspire endless fun and creative adventures for your children!
  </p>
</div>

        </div>
      </div>
       
    );
};

export default About;