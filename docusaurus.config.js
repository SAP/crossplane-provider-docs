// @ts-check
// remark-directive is ESM-only; require() returns the module namespace object
const remarkDirective = (() => {
  const m = require('remark-directive');
  return m.default ?? m;
})();
const remarkImageLight = require('./src/plugins/remark-image-light');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Crossplane Provider Docs',
  tagline: 'Documentation for SAP Crossplane Providers',
  favicon: 'img/co_axolotl.png',

  url: 'https://sap.github.io',
  baseUrl: '/crossplane-provider-docs/',

  organizationName: 'SAP',
  projectName: 'crossplane-provider-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [require.resolve('./src/plugins/roadmap-plugin')],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: require.resolve('./sidebars.js'),
          sidebarCollapsible: true,
          remarkPlugins: [remarkDirective, remarkImageLight],
          exclude: [
            // Exclude everything in a submodule except its docs/ subfolder.
            // Add two lines per new submodule, e.g. for crossplane-provider-hana:
            //   'crossplane-provider-hana/!(docs)/**',
            //   'crossplane-provider-hana/!(docs)',
            'crossplane-provider-btp/!(docs)/**',
            'crossplane-provider-btp/!(docs)',
            'crossplane-provider-hana/!(docs)/**',
            'crossplane-provider-hana/!(docs)',
            'crossplane-provider-cloudfoundry/!(docs)/**',
            'crossplane-provider-cloudfoundry/!(docs)',
            // xp-clifford: exclude everything except its docs/ subfolder.
            'xp-clifford/!(docs)/**',
            'xp-clifford/!(docs)',
          ],
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Crossplane Provider Docs',
        logo: {
          alt: 'Crossplane Axolotl Logo',
          src: 'img/co_axolotl.png',
        },
        items: [
          {
            to: '/docs/get-started/understand-providers',
            position: 'left',
            label: 'Introduction',
          },
          {
            to: '/docs/contribution/contribution-guidelines',
            position: 'left',
            label: 'Contribute',
          },
          {
            to: '/docs/crossplane-provider-btp/docs/end-user-guides/btp',
            position: 'left',
            label: 'SAP BTP',
          },
          {
            to: '/docs/crossplane-provider-cloudfoundry/docs/end-user-guides/cloudfoundry',
            position: 'left',
            label: 'Cloud Foundry',
          },
          {
            to: '/docs/crossplane-provider-hana/docs/end-user-guides/hana',
            position: 'left',
            label: 'SAP HANA',
          },
          {
            type: 'dropdown',
            label: 'CRD Browser',
            position: 'right',
            className: 'navbar-crd-browser',
            items: [
              {
                href: 'https://doc.crds.dev/github.com/SAP/crossplane-provider-btp',
                label: 'crossplane-provider-btp',
              },
              {
                href: 'https://doc.crds.dev/github.com/SAP/crossplane-provider-hana',
                label: 'crossplane-provider-hana',
              },
              {
                href: 'https://doc.crds.dev/github.com/SAP/crossplane-provider-cloudfoundry',
                label: 'crossplane-provider-cloudfoundry',
              },
            ],
          },
          {
            type: 'dropdown',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repositories',
            items: [
              {
                href: 'https://github.com/SAP/crossplane-provider-btp',
                label: 'crossplane-provider-btp',
              },
              {
                href: 'https://github.com/SAP/crossplane-provider-hana',
                label: 'crossplane-provider-hana',
              },
              {
                href: 'https://github.com/SAP/crossplane-provider-cloudfoundry',
                label: 'crossplane-provider-cloudfoundry',
              },
              {
                href: 'https://github.com/SAP/xp-clifford',
                label: 'xp-clifford',
              },
              {
                href: 'https://github.com/SAP/crossplane-provider-docs',
                label: 'This documentation',
              },
            ],
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Contribution',
                to: '/docs/contribution/contribution-guidelines',
              },
              {
                label: 'crossplane-provider-btp',
                to: '/docs/crossplane-provider-btp/docs/end-user-guides/btp',
              },
              {
                label: 'crossplane-provider-cloudfoundry',
                to: '/docs/crossplane-provider-cloudfoundry/docs/end-user-guides/cloudfoundry',
              },
              {
                label: 'crossplane-provider-hana',
                to: '/docs/crossplane-provider-hana/docs/end-user-guides/hana',
              },
              {
                label: 'xp-clifford',
                to: '/docs/xp-clifford/docs/overview',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/SAP/crossplane-provider-docs',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} SAP SE or an SAP affiliate company. All rights reserved.`,
      },
      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
      },
      docs: {
        sidebar: {
          autoCollapseCategories: true,
        },
      },
    }),

  // Each submodule's docs/ directory is added so that images in docs/img/ are served at /img/...
  // To add a new submodule, append its docs path, e.g. 'docs/crossplane-provider-xyz/docs'
  staticDirectories: ['static', 'docs/crossplane-provider-btp/docs', 'docs/crossplane-provider-hana/docs', 'docs/crossplane-provider-cloudfoundry/docs', 'docs/xp-clifford/docs'],
};

module.exports = config;
