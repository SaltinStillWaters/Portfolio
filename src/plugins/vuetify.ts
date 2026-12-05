/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'light',
    // colors mirror src/assets/styles/fonts.css
    themes: {
      light: {
        colors: {
          background: '#f6f5f1',
          primary: '#e2552b',
        },
      },
    },
  },
})
