const closeLightbox = (lightbox, lightboxImg) => {
  if (lightbox.hasAttribute('hidden')) return
  lightbox.setAttribute('hidden', '')
  lightboxImg.src = ''
  document.body.style.overflow = ''
}

const openLightbox = (card, lightbox, lightboxImg, titleEl, textEl) => {
  const src = card.getAttribute('data-src')
  const meta = card.querySelector('.cert-meta')
  const title = meta ? meta.querySelector('.m-title').textContent : ''
  const summary = meta ? meta.querySelector('.m-summary').textContent : ''

  if (!src) return
  lightboxImg.src = src
  titleEl.textContent = title
  textEl.textContent = summary
  lightbox.removeAttribute('hidden')
  document.body.style.overflow = 'hidden'
}

const initCertLightbox = () => {
  const lightbox = document.getElementById('certLightbox')
  if (!lightbox) return

  const lightboxImg = document.getElementById('certLightboxImg')
  const titleEl = document.getElementById('certLightboxTitle')
  const textEl = document.getElementById('certLightboxText')

  document.querySelectorAll('.cert-card').forEach((card) => {
    card.addEventListener('click', () =>
      openLightbox(card, lightbox, lightboxImg, titleEl, textEl)
    )
  })

  lightbox.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) {
      closeLightbox(lightbox, lightboxImg)
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hasAttribute('hidden')) {
      closeLightbox(lightbox, lightboxImg)
    }
  })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCertLightbox, { once: true })
} else {
  initCertLightbox()
}