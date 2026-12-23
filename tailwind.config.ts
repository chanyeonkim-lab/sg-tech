import type { Config } from "tailwindcss"
import typography from "@tailwindcss/typography"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Blue design system (Salesforce-inspired palette)
        'eb-15': '#001E5B',
        'eb-20': '#002775',
        'eb-30': '#022AC0',
        'eb-50': '#066AFE',
        'eb-80': '#A8CBFF',
        'eb-95': '#EDF4FF',
        'cb-40': '#05628A',
        'cb-68': '#00B3FF',
        'cb-80': '#90D0FE',
        'cb-90': '#CFE9FE',
        'cb-95': '#EAF5FE',
        ink: '#001E5B',
        muted: '#3A4F7A',
        brand: '#066AFE',
        // Legacy tokens remapped to the blue system so older markup and MDX stay consistent
        'sg-yellow': '#00B3FF',
        'sg-yellow-dark': '#066AFE',
        'sg-yellow-pale': '#EAF5FE',
        'sg-charcoal': '#001E5B',
        'sg-dark-gray': '#002775',
        'sg-gray': '#3A4F7A',
        'sg-pale-gray': '#CFE9FE',
        'sg-cream': '#EAF5FE',
      },
      boxShadow: {
        container: '0 8px 24px rgba(6,106,254,0.18)',
        'container-lg': '0 16px 40px rgba(6,106,254,0.22)',
      },
      fontFamily: {
        sans: ['var(--font-pretendard)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        pretendard: ['var(--font-pretendard)', 'sans-serif'],
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.sg-charcoal'),
            '--tw-prose-headings': theme('colors.sg-charcoal'),
            '--tw-prose-lead': theme('colors.sg-dark-gray'),
            '--tw-prose-links': theme('colors.sg-yellow-dark'),
            '--tw-prose-bold': theme('colors.sg-charcoal'),
            '--tw-prose-counters': theme('colors.sg-yellow-dark'),
            '--tw-prose-bullets': theme('colors.sg-yellow'),
            '--tw-prose-quote-borders': theme('colors.sg-yellow'),
            '--tw-prose-quotes': theme('colors.sg-charcoal'),
            '--tw-prose-hr': theme('colors.sg-pale-gray'),
            '--tw-prose-th-borders': theme('colors.sg-charcoal'),
            '--tw-prose-td-borders': theme('colors.sg-pale-gray'),
            lineHeight: '1.9',
            p: { lineHeight: '1.9', marginTop: '1.25em', marginBottom: '1.5em' },
            'h2': {
              marginTop: '3em',
              marginBottom: '1em',
              lineHeight: '1.4',
              paddingBottom: '0.5em',
              borderBottomWidth: '3px',
              borderBottomColor: theme('colors.cb-90'),
            },
            'h3': {
              marginTop: '2.25em',
              marginBottom: '0.75em',
              lineHeight: '1.4',
            },
            'ul > li, ol > li': {
              marginTop: '0.5em',
              marginBottom: '0.5em',
              paddingLeft: '0.25em',
            },
            'ul > li::marker': { color: theme('colors.sg-yellow-dark') },
            'ol > li::marker': { color: theme('colors.sg-yellow-dark'), fontWeight: '700' },
            strong: { color: theme('colors.sg-charcoal'), fontWeight: '700' },
            a: { fontWeight: '600', textDecoration: 'underline', textDecorationThickness: '2px', textUnderlineOffset: '2px' },
            blockquote: {
              fontStyle: 'normal',
              fontWeight: '500',
              borderLeftWidth: '4px',
              paddingLeft: '1.25em',
              backgroundColor: theme('colors.sg-cream'),
              padding: '1em 1.25em',
              borderRadius: '0.5rem',
            },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            table: {
              fontSize: '0.95em',
              lineHeight: '1.6',
            },
            'thead th': {
              backgroundColor: theme('colors.sg-cream'),
              padding: '0.75em 1em',
              fontWeight: '700',
            },
            'tbody td': {
              padding: '0.75em 1em',
            },
            'code': {
              backgroundColor: theme('colors.sg-cream'),
              padding: '0.125em 0.375em',
              borderRadius: '0.25rem',
              fontWeight: '500',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
          },
        },
        lg: {
          css: {
            p: { lineHeight: '1.9' },
          },
        },
      }),
    },
  },
  plugins: [typography],
}
export default config
