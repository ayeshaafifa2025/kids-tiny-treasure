1.project name: kids tiny treasure

2.purpose: "Tiny Treasure-Discover joyful toys for kids
" is an online platform for children's toys that allows families to explore, browse and purchase safe and certified toys . Users can view detailed information about each toy and take advantages of special offers and coupons. The Website aims to create a fun ,engaging and trustworthy shopping experience for parents and kids alike.

3.Live URL: http://coruscating-dolphin-4c725d.netlify.app

4.Key features : Project Overview

According to the assignment requirements, this project is a responsive web application designed for selling children’s toys. The website is named “Tiny Treasure”, featuring bright visuals, modern layouts, and functional authentication. Below are all the main functionalities and features implemented in this project.

 Core Features & Functionalities
 1. Home Page

Includes a navigation bar containing the website name, two route links, a user icon, and a login/logout button.

Features an auto-play image slider displaying colorful toy images.

A Popular Toys section showcasing 12 different toys.

Two extra descriptive sections highlighting toy safety features and special offers.

A footer section that contains a short description, informative links, and social media connections.

 2. Authentication System

The website uses a Firebase Authentication System.

Unauthenticated users can freely access the Home page and the Footer’s public routes such as About Us, Contact Us, Terms & Conditions, and Privacy Policy.

Certain routes are protected (Private Routes):

My Profile

Toy Details Page (via “Discover More” button)

Coupon Section (via “Find Coupon Codes” button)
Clicking on these routes without logging in will redirect users to the Login page.

 3. User Login & Registration

Login Page:

Contains Email and Password fields (both required).

Includes error messages for invalid inputs or empty fields.

Provides a Forgot Password option — allows users to reset password through email verification.

Includes Google Sign-In integration for easy login using Google accounts.

Registration Page:

Includes password validation:

Minimum 8 characters.

At least one uppercase and one lowercase English letter.

Displays error messages for incomplete or invalid inputs.

After successful registration, users are redirected to the Home page.

 4. User Profile Management

Once logged in:

The navigation bar dynamically displays the user’s email instead of the website name.

The user icon shows the profile image (hovering shows user’s name).

The Login button changes to a Logout button.

Users can visit My Profile to view their registration details.

From this page, users can update their name and profile picture.

 5. Toy Details & Purchase Request

On the Home page, each toy card includes a “Discover More” button.

Clicking it (for logged-in users) opens a Toy Details page, displaying full toy information.

The page includes a form that auto-fills the user’s name and email — upon clicking “Buy Now”, a toy purchase request is recorded.

 6. Coupon Codes Section

Logged-in users can access a Coupon Page via the “Find Coupon Codes” button.

The page displays five active coupon codes for special offers.

 7. Footer Section

Contains four informative routes:

About Us

Contact Us

Terms & Conditions

Privacy Policy

Also includes four social media links under “Follow Us”.

 8. Dynamic & Interactive Features

Each page includes a dynamic title set using react-helmet.

Common Navigation Bar and Footer are shared across all pages (except the error page).

All other page sections are dynamically loaded.

Error Page implemented to handle invalid routes.

React Toastify used for success and error notifications.

User data remains persistent even after page reload (handled through Firebase Auth state).

 9. Responsive Design

Fully responsive layout — optimized for mobile, tablet, and desktop devices.

All sections, including Navbar, Sliders, Toy Cards, and Footer, adjust automatically for different screen sizes.

 10. Technology Stack

Frontend: React.js, React Router, Tailwind CSS, DaisyUI

Authentication: Firebase Authentication

Toast Alerts: React Toastify

Dynamic Title: React Helmet

Responsive Layout: Tailwind Flexbox & Grid utilities



5.npm packages used here: 
a. firebase : For authentication , database and profile management.
b.react-router: For client side routing and protected routes.
c.tailwindcss: For utility-first styling and responsive design
d.daisyui:  For ready made UI-components built on top of Tailwind CSS
e.react-icons: For using vector icons in the react components.
f.react-toastify: To display Elegant pop-up notifications for success or error message.
g.react-helmet: To add dynamic title For every page.
h.Swiper slider: To show slides on website.


