import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import VoiceCommander from '@/components/VoiceCommander.vue'
import { FakeRecognition } from '../helpers/FakeRecognition'

function mountComponent(options = {}) {
  const vuetify = createVuetify({ components, directives })
  const wrapper = mount(VoiceCommander, {
    ...options,
    global: { plugins: [vuetify], ...options.global }
  })
  return { wrapper, vuetify }
}

describe('VoiceCommander', () => {
  beforeEach(() => {
    // Substituïm l'API del navegador pel nostre doble
    vi.stubGlobal('webkitSpeechRecognition', FakeRecognition)
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("mostra l'estat inicial", () => {
    const { wrapper } = mountComponent()
    expect(wrapper.get('[data-testid="status"]').text()).toBe('En espera')
    expect(wrapper.get('[data-testid="ui-message"]').text()).toBe('Prem el botó per començar...')
  })

  it('en prémer "Escolta" es posa a escoltar i desactiva el botó', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    expect(FakeRecognition.last.started).toBe(true)
    expect(wrapper.get('[data-testid="status"]').text()).toBe('Escoltant...')
    expect(wrapper.get('[data-testid="listen-btn"]').attributes('disabled')).toBeDefined()
  })

  it('mostra el text intermig mentre parlem', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.speak('salu', { isFinal: false })
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="interim"]').text()).toBe('Detectant: salu')
  })

  it('respon a la comanda "saluda"', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.speak('Saluda')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="ui-message"]').text()).toContain('Hola!')
    expect(wrapper.get('[data-testid="card"]').classes()).toContain('text-success')
  })

  it("mostra l'error si el micròfon no detecta veu", async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')

    FakeRecognition.last.fail('no-speech')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="error"]').text()).toContain('no-speech')
  })

  it('la comanda "esborra" restaura el missatge i el color inicials', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('saluda')
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('Esborra!')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="ui-message"]').text()).toBe('Prem el botó per començar...')
    expect(wrapper.get('[data-testid="card"]').classes()).toContain('text-primary')
  })

  it('canvia el tema amb les comandes "mode fosc" i "mode clar"', async () => {
    const { wrapper, vuetify } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('Mode fosc.')
    await wrapper.vm.$nextTick()
    expect(vuetify.theme.global.name.value).toBe('dark')

    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('Mode clar.')
    await wrapper.vm.$nextTick()
    expect(vuetify.theme.global.name.value).toBe('light')
  })

  it('mostra un snackbar d’error amb el text no reconegut', async () => {
    const { wrapper } = mountComponent({ attachTo: document.body })
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('obre la finestra')

    await vi.waitFor(() => {
      const snackbar = document.body.querySelector('[data-testid="error-snackbar"]')
      expect(snackbar).not.toBeNull()
      expect(snackbar.textContent).toContain('obre la finestra')
    })

    wrapper.unmount()
  })
})