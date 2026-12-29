import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/reveal'
import { vParallax } from './directives/parallax'
import './styles/main.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.directive('parallax', vParallax)
app.mount('#app')
