// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Anagolay and Kelp wiki and docs',
  tagline: 'All Anagolay and Kelp related documentation',
  url: 'https://anagolay.dev',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'https://ipfs.anagolay.network/ipfs/QmQVnJYMMDwXo8MRpaMb998rV6bkYUX1brrpvCLwGVCzLS?filename=favicon.svg',
  trailingSlash: true,
  scripts: [{ src: 'https://analytics.kelp.digital/js/plausible.js', defer: true, 'data-domain': 'anagolay.dev' }],
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    [
      '@docusaurus/preset-classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: false,
        theme: {
          customCss: [require.resolve('./src/css/custom.css')],
        },
        pages: {},
      }),
    ],
  ],
  // @ts-ignore
  plugins: [require('./plugins/gitpod')],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Anagolay+Kelp=😻',
        logo: {
          alt: 'Anagolay+kelp logo',
          src: 'https://ipfs.anagolay.network/ipfs/QmVpp83HfN3gdhd6fgjQcGqga9yw7kXB7qpmCMWsChnTDP',
          target: '_self',
          width: 32,
          height: 32,
          className: 'tw-rounded-full',
        },
        items: [
          {
            type: 'doc',
            docId: 'README',
            position: 'left',
            label: 'What is Anagolay?',
          },

          {
            label: 'Testnet Explorer',
            position: 'right',
            href: 'https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Fidiyanale-testnet.anagolay.io',
          },
          {
            label: 'Discord',
            position: 'right',
            href: 'https://discordapp.com/invite/WHe4EuY',
          },

          {
            label: 'Anagolay White Paper',
            position: 'right',
            href: 'https://bit.ly/Anagolay_WhitePaper_wip',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Anagolay Quick Links',
            items: [
              {
                label: 'Docs',
                to: '/docs',
              },
              {
                label: 'JS/TS SDK',
                to: '/docs/anagolay/js-sdk/',
              },
              {
                label: 'Anagolay CLI',
                to: '/docs/anagolay/support/anagolay-cli',
              },
              {
                label: 'Anagolay Explanation Deck',
                position: 'right',
                href: 'https://bit.ly/Anagolay_Deck_202209',
              },
            ],
          },
          {
            title: 'Kelp Quick Links',
            items: [
              {
                label: 'Macula is missing layer for IPFS',
                to: '/docs/kelp/macula',
              },
              {
                label: 'Remote signer',
                to: '/docs/kelp/remote-signer',
              },
              {
                label: 'Web3 auth',
                to: '/docs/kelp/multi-authentication',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/WHe4EuY',
              },
              {
                label: 'Matrix',
                href: 'https://matrix.to/#/#anagolay-general:matrix.org',
              },
              {
                label: 'Anagolay Twitter',
                href: 'https://twitter.com/AnagolayNet',
              },
              {
                label: 'Idiyanale Twitter',
                href: 'https://twitter.com/IdiyanaleNet',
              },
            ],
          },
          {
            title: 'Websites',
            items: [
              {
                href: 'https://kelp.digital',
                label: 'Kelp Digital',
                position: 'right',
              },
              {
                href: 'https://anagolay.network',
                label: 'Anagolay Network',
                position: 'right',
              },
              {
                href: 'https://github.com/anagolay',
                label: 'Anagolay GitHub',
                position: 'right',
              },
              {
                href: 'https://github.com/kelp-hq',
                label: 'Kelp Digital GitHub',
                position: 'right',
              },
            ],
          },
        ],
        copyright: `Copyright © 2019 - ${new Date().getFullYear()} Kelp Digital OÜ`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['rust'],
      },
    }),
};

module.exports = config;
