// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';

// GitHub Pages project site: https://<user>.github.io/<repo>/
const GITHUB_USER = 'pankajkarki11';
const REPO = 'Learn-anything-React-Golan';

const mermaidScript = `
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';
const render = async () => {
  const nodes = [...document.querySelectorAll('pre.mermaid')];
  if (!nodes.length) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  const v = dark
    ? { darkMode: true, background: '#1b1512', primaryColor: '#3a2518', primaryBorderColor: '#f0a060', primaryTextColor: '#f5ede4', secondaryColor: '#2a211c', tertiaryColor: '#241c18', lineColor: '#a8968a', clusterBkg: '#211a16', clusterBorder: '#5a4334', noteBkgColor: '#3a2a1c', noteTextColor: '#f5ede4', actorBkg: '#3a2518', actorBorder: '#f0a060', actorTextColor: '#f5ede4', signalColor: '#e8d9cc', signalTextColor: '#f5ede4' }
    : { darkMode: false, background: '#fdfaf4', primaryColor: '#fbe6d9', primaryBorderColor: '#bf5130', primaryTextColor: '#2a1f18', secondaryColor: '#f5ecdf', tertiaryColor: '#faf3ea', lineColor: '#8a786b', clusterBkg: '#f8efe4', clusterBorder: '#dcc7b4', noteBkgColor: '#fff4d6', noteTextColor: '#2a1f18', actorBkg: '#fbe6d9', actorBorder: '#bf5130', actorTextColor: '#2a1f18', signalColor: '#3b2e25', signalTextColor: '#2a1f18' };
  mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: { ...v, fontFamily: 'Inter Variable, system-ui, sans-serif', fontSize: '15px' } });
  for (const n of nodes) {
    if (n.dataset.src === undefined) n.dataset.src = n.textContent;
    else { n.removeAttribute('data-processed'); n.textContent = n.dataset.src; }
  }
  await mermaid.run({ nodes });
};
render();
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
`;

export default defineConfig({
  site: `https://${GITHUB_USER}.github.io`,
  base: `/${REPO}`,
  markdown: { processor: unified({ remarkPlugins: [remarkMermaid] }) },
  integrations: [
    starlight({
      title: 'Backend from First Principles',
      description: 'A 100-session, Socratic backend & full-stack engineering course in Go (Golang) + React, built around a fintech wallet and a live duel game.',
      logo: { src: './src/assets/icon.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${GITHUB_USER}/${REPO}` }],
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/fraunces',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/custom.css',
      ],
      expressiveCode: {
        themes: ['vitesse-dark', 'rose-pine-dawn'],
        styleOverrides: {
          borderRadius: '0.6rem',
          codeFontFamily: "'JetBrains Mono Variable', ui-monospace, monospace",
          codeBackground: 'var(--be-code-bg)',
          frames: { editorBackground: 'var(--be-code-bg)', terminalBackground: 'var(--be-code-bg)' },
        },
      },
      head: [
        // Apply the remembered sidebar state before first paint (no flash).
        {
          tag: 'script',
          content:
            "try{if(localStorage.getItem('be-sidebar')==='collapsed')document.documentElement.dataset.sidebar='collapsed'}catch(e){}",
        },
        { tag: 'script', attrs: { type: 'module' }, content: mermaidScript },
      ],
      // No right-hand sidebar: an inline "On this page" list sits under each title instead.
      tableOfContents: false,
      components: { PageTitle: './src/components/PageTitle.astro' },
      lastUpdated: true,
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'How this course works', slug: 'start/overview' },
            { label: 'Everything we will touch', slug: 'start/topics' },
            { label: 'The flagship: a digital wallet', slug: 'start/flagship' },
          ],
        },
        {
          label: 'React',
          items: [
            { label: 'Overview & learning path', slug: 'react-curriculum' },
            { label: '0 · Preface: Why React & the 20/80 Rule', slug: 'react-curriculum/preface' },
            { label: 'Glossary & cheat sheet', slug: 'react-curriculum/glossary' },
            {
              label: '1 · Pure Basic (Zero → Portfolio)',
              items: [{ autogenerate: { directory: 'react-curriculum/basic' } }],
            },
            {
              label: '2 · Intermediate (E-Commerce App)',
              items: [{ autogenerate: { directory: 'react-curriculum/intermediate' } }],
            },
            {
              label: '3 · Mastery (Google & Meta Staff)',
              items: [{ autogenerate: { directory: 'react-curriculum/mastery' } }],
            },
            {
              label: '4 · Research & Open Source',
              items: [{ autogenerate: { directory: 'react-curriculum/research' } }],
            },
            {
              label: '5 · All About Components (UI Library)',
              items: [{ autogenerate: { directory: 'react/all-about-components' } }],
            },
            {
              label: '6 · Hands-On Track: Maths Duel + Go',
              collapsed: true,
              items: [
                { label: 'Track overview', slug: 'react' },
                { label: 'The knowledge map', slug: 'react/map' },
                { label: '1 · Components, JSX and props', slug: 'react/0001-components-jsx-and-props' },
                { label: '2 · State, events and useState', slug: 'react/0002-state-and-events-usestate' },
                { label: '3 · Side effects, useEffect and useRef', slug: 'react/0003-effects-and-hooks-useeffect' },
                { label: '4 · Starting a React project with Vite', slug: 'react/0004-starting-the-react-project' },
                { label: '5 · Building the duel UI components', slug: 'react/0005-building-components' },
                { label: '6 · Talking to Go (HTTP & WebSocket)', slug: 'react/0006-talking-to-the-go-server' },
              ],
            },
          ],
        },
        {
          label: 'PHP & Laravel',
          items: [
            { label: 'Overview & learning path', slug: 'laravel-curriculum' },
            { label: '0 · Preface: Why Laravel & the 20/80 Rule', slug: 'laravel-curriculum/preface' },
            { label: 'Glossary & cheat sheet', slug: 'laravel-curriculum/glossary' },
            {
              label: '1 · Pure Basic (PHP → First Laravel App)',
              items: [{ autogenerate: { directory: 'laravel-curriculum/basic' } }],
            },
            {
              label: '2 · Intermediate (E-Commerce Backend)',
              items: [{ autogenerate: { directory: 'laravel-curriculum/intermediate' } }],
            },
            {
              label: '3 · Mastery (Staff Backend Engineer)',
              items: [{ autogenerate: { directory: 'laravel-curriculum/mastery' } }],
            },
            {
              label: '4 · Research & Open Source',
              items: [{ autogenerate: { directory: 'laravel-curriculum/research' } }],
            },
            {
              label: '5 · All About Features (Backend Kit)',
              items: [{ autogenerate: { directory: 'laravel/all-about-features' } }],
            },
            {
              label: '6 · Hands-On Track: Maths Duel + Laravel',
              collapsed: true,
              items: [
                { label: 'Track overview', slug: 'laravel' },
                { label: 'The knowledge map', slug: 'laravel/map' },
                { label: '1 · Routes and JSON responses', slug: 'laravel/0001-routes-and-json-responses' },
                { label: '2 · Modelling the duel', slug: 'laravel/0002-modelling-the-duel' },
                { label: '3 · Game rules and testing', slug: 'laravel/0003-game-rules-and-testing' },
                { label: '4 · The duel HTTP API', slug: 'laravel/0004-duel-http-api' },
                { label: '5 · Live updates with Reverb', slug: 'laravel/0005-live-updates-with-reverb' },
                { label: '6 · React client & shipping', slug: 'laravel/0006-react-client-and-shipping' },
              ],
            },
          ],
        },
        {
          label: 'golan:everything',
          items: [
            { label: 'Overview & learning path', slug: 'golan-everything' },
            { label: '0 · Preface: Why Go & the 20/80 Rule', slug: 'golan-everything/preface' },
            { label: 'Glossary & cheat sheet', slug: 'golan-everything/glossary' },
            {
              label: '1 · Pure Basic (Zero → Portfolio)',
              items: [{ autogenerate: { directory: 'golan-everything/basic' } }],
            },
            {
              label: '2 · Intermediate (ShopStack E-Commerce API)',
              items: [{ autogenerate: { directory: 'golan-everything/intermediate' } }],
            },
            {
              label: '3 · Mastery (Google & Staff Go)',
              items: [{ autogenerate: { directory: 'golan-everything/mastery' } }],
            },
            {
              label: '4 · Research & Open Source',
              items: [{ autogenerate: { directory: 'golan-everything/research' } }],
            },
          ],
        },
        {
          label: 'Go (Golang): from scratch',
          items: [
            { label: 'Start here', slug: 'golang' },
            { label: 'The knowledge map', slug: 'golang/map' },
            { label: '0 · Setup, debugging & playgrounds', slug: 'golang/0000-setup-tooling-and-debugging' },
            { label: '1 · Basics, variables & loops', slug: 'golang/0001-go-basics-keywords-and-types' },
            { label: '2 · Functions, structs & errors', slug: 'golang/0002-functions-structs-pointers-errors' },
            { label: '3 · Interfaces, packages & tests', slug: 'golang/0003-interfaces-packages-and-testing' },
            { label: '4 · net/http JSON API', slug: 'golang/0004-http-server-and-json-api' },
            { label: '5 · Concurrency & mutexes', slug: 'golang/0005-concurrency-goroutines-channels-mutex' },
            { label: '6 · Embedding React & shipping', slug: 'golang/0006-embedding-react-and-shipping' },
            {
              label: 'Go Backend Mastery (Zero to Pro)',
              items: [{ autogenerate: { directory: 'golang/backend-mastery' } }],
            },
            {
              label: 'Sriniously: LAST Go Basics Video',
              items: [{ autogenerate: { directory: 'golang/sriniously-go-basics' } }],
            },
          ],
        },
        { label: 'Maths: build a duel game', items: [{ autogenerate: { directory: 'maths' } }] },
        { label: 'Roadmap (100 sessions)', slug: 'roadmap' },
        { label: 'My progress', slug: 'progress' },
        { label: 'Sessions', items: [{ autogenerate: { directory: 'sessions' } }] },
        {
          label: 'Resources',
          items: [
            { label: 'Reference library', slug: 'resources/references' },
            { label: 'Sriniously notes map', slug: 'resources/sriniously-map' },
          ],
        },
      ],
    }),
  ],
});
