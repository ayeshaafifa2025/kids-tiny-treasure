import React from 'react';
import { Helmet } from 'react-helmet';

const Terms = () => {
    return (
<div>
  <Helmet>
          <title>
            Terms & Condition
          </title>

        </Helmet>

<div>
            <div className="max-w-4xl mx-auto px-6 py-10">
  <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
  <p className="mb-4">
    Welcome to Tiny Treasure. By accessing our website, you agree to comply with and be bound by the following terms and conditions:
  </p>
  <ul className="list-disc list-inside mb-4">
    <li>All products listed on Tiny Treasure are subject to availability and may change without notice.</li>
    <li>Prices and promotions are valid only while supplies last and may be modified at any time.</li>
    <li>Users are responsible for providing accurate shipping and billing information.</li>
    <li>We reserve the right to refuse service or cancel orders at our discretion.</li>
    <li>All content, images, and designs on this website are property of Tiny Treasure and may not be reproduced without permission.</li>
  </ul>
  <p>
    By using our website, you agree to these terms. Please review them carefully before making any purchases.
  </p>
</div>

        </div>
</div>
      




        
    );
};

export default Terms;