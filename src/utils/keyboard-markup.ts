const startKeyboardMarkup = [
  [
    {
      text: 'Launch Hub',
      web_app: {
        url: 'https://dashboard.ravenra.io/api-dashboard', // Ganti dengan domain kamu
      },
    },
  ],
  [
    {
      text: 'Website 🌐',
      url: 'https://www.ravenra.io/',
    },
    {
      text: 'Twitter / X ',
      url: 'https://x.com/Ravenra_io',
    },
    {
      text: 'GitBook 🗒',
      url: 'https://docs.ravenra.io/',
    },
  ],
];

const captionWelcome = `
*Ravenra - Build Native 3D*
*With AI Built for It ✨*

Bring your ideas to life in 3D, instantly. Create detailed assets and dynamic virtual worlds without any prior experience.`

export const keyboardMarkup = {
  caption: captionWelcome,
  start: startKeyboardMarkup,
};
