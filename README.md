# Typescript port of 3D Portfolio Website with Three.js and React.js by adrianhajdin

This is a typescript port of the 3D Portfolio Website example by @adrianhajdin.

Check out the original repo [here](https://github.com/adrianhajdin/project_3D_developer_portfolio).

The accompanying youtube video tutorial can be found here [here](https://www.youtube.com/watch?v=0fYi8SGA20k).
___


## Getting Started
After checking out the code, run the following two commands to install dependencies and start the dev server:

````
npm install

npm run dev
````

## EmailJS Setup for Contact Form
To enable the contact form to send emails, you need to set up EmailJS:

1. Sign up for a free account at [EmailJS](https://www.emailjs.com/).
2. Create a new email service (e.g., Gmail).
3. Create an email template with the following variables: `from_name`, `to_name`, `from_email`, `to_email`, `message`.
4. Copy your Service ID, Template ID, and Public Key.
5. Update the `.env` file with your actual values:
   ```
   VITE_APP_EMAILJS_SERVICE_ID=your_actual_service_id
   VITE_APP_EMAILJS_TEMPLATE_ID=your_actual_template_id
   VITE_APP_EMAILJS_PUBLIC_KEY=your_actual_public_key
   ```
6. Restart the dev server after updating the environment variables.
___

## Notes


In comparison to the original code I made a couple of small changes:
- replaced the original [SectionWrapper higher-order component](https://github.com/adrianhajdin/project_3D_developer_portfolio/blob/main/src/hoc/SectionWrapper.jsx), with a [SectionWrapper component](https://github.com/nebomilic/3d_portfolio/blob/main/src/components/utils/SectionWrapper.tsx). Hocs are hard to type and to me it felt more natural to use a simple component in this place
- replaced [`react-tilt`](https://www.npmjs.com/package/react-tilt) dependency with [`react-parallax-tilt`](https://www.npmjs.com/package/react-parallax-tilt). The latter is based on typescript and is under active development.
- couple of minor adjustment because typescript 🤷


That's it!


