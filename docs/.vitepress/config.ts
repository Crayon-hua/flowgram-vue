import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const root = dirname(fileURLToPath(import.meta.url))
const github = 'https://github.com/Crayon-hua/flowgram-vue'

const zhNav = [
  { text: '在线试玩', link: 'https://crayon-hua.github.io/flowgram-vue/play/free/' },
  { text: '指引', link: '/guide/getting-started' },
  { text: '物料', link: '/materials/introduction' },
  { text: '示例', link: '/examples/' },
  { text: 'API', link: '/api/' },
]

const enNav = [
  { text: 'Live Playground', link: 'https://crayon-hua.github.io/flowgram-vue/play/free/' },
  { text: 'Guide', link: '/en/guide/getting-started' },
  { text: 'Materials', link: '/en/materials/introduction' },
  { text: 'Examples', link: '/en/examples/' },
  { text: 'API', link: '/en/api/' },
]

const zhSidebar = {
  '/guide/': [
    {
      text: '开始',
      items: [
        { text: '快速上手', link: '/guide/getting-started' },
        { text: '脚手架', link: '/guide/quick-start' },
        { text: '编辑器', link: '/guide/editor' },
      ],
    },
    {
      text: '引擎',
      items: [
        { text: '画布', link: '/guide/canvas' },
        { text: '表单', link: '/guide/form' },
        { text: '变量', link: '/guide/variable' },
        { text: '插件', link: '/guide/plugins' },
      ],
    },
    {
      text: '工具',
      items: [{ text: 'CLI', link: '/guide/cli' }],
    },
  ],
  '/materials/': [
    {
      text: '物料',
      items: [{ text: '简介', link: '/materials/introduction' }],
    },
  ],
  '/examples/': [
    {
      text: '示例',
      items: [{ text: '概览', link: '/examples/' }],
    },
  ],
  '/api/': [
    {
      text: 'API',
      items: [{ text: '包一览', link: '/api/' }],
    },
  ],
}

const enSidebar = {
  '/en/guide/': [
    {
      text: 'Getting started',
      items: [
        { text: 'Introduction', link: '/en/guide/getting-started' },
        { text: 'Scaffold', link: '/en/guide/quick-start' },
        { text: 'Editor', link: '/en/guide/editor' },
      ],
    },
    {
      text: 'Engine',
      items: [
        { text: 'Canvas', link: '/en/guide/canvas' },
        { text: 'Form', link: '/en/guide/form' },
        { text: 'Variable', link: '/en/guide/variable' },
        { text: 'Plugins', link: '/en/guide/plugins' },
      ],
    },
    {
      text: 'Tooling',
      items: [{ text: 'CLI', link: '/en/guide/cli' }],
    },
  ],
  '/en/materials/': [
    {
      text: 'Materials',
      items: [{ text: 'Introduction', link: '/en/materials/introduction' }],
    },
  ],
  '/en/examples/': [
    {
      text: 'Examples',
      items: [{ text: 'Overview', link: '/en/examples/' }],
    },
  ],
  '/en/api/': [
    {
      text: 'API',
      items: [{ text: 'Packages', link: '/en/api/' }],
    },
  ],
}

export default defineConfig({
  base: process.env.DOCS_BASE ?? '/flowgram-vue/',
  title: 'FlowGram.vue',
  description: '面向 Vue 3 的工作流开发框架：画布、表单、变量、物料。',
  lang: 'zh-CN',
  lastUpdated: true,
  ignoreDeadLinks: true,
  head: [['meta', { name: 'keywords', content: 'FlowGram, flowgram, Vue' }]],
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '面向 Vue 3 的工作流开发框架：画布、表单、变量、物料。',
      themeConfig: {
        nav: zhNav,
        sidebar: zhSidebar,
        outline: { label: '本页目录', level: 'deep' },
        lastUpdated: { text: '最后更新于' },
        docFooter: { prev: '上一页', next: '下一页' },
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '回到顶部',
        langMenuLabel: '切换语言',
        socialLinks: [{ icon: 'github', link: github }],
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      description: 'A Vue 3 workflow framework: canvas, form, variables, materials.',
      themeConfig: {
        nav: enNav,
        sidebar: enSidebar,
        outline: 'deep',
        socialLinks: [{ icon: 'github', link: github }],
      },
    },
  },
  themeConfig: {
    logo: '/flowgram-logo.svg',
    siteTitle: 'FlowGram.vue',
    socialLinks: [{ icon: 'github', link: github }],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除查询条件',
                backButtonTitle: '关闭搜索',
                noResultsText: '无法找到相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '输入',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'esc',
                },
              },
            },
          },
        },
      },
    },
  },
  vite: {
    server: {
      port: 5300,
      fs: {
        allow: [resolve(root, '../..')],
      },
    },
  },
})
