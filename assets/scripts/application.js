import 'popper.js'
import 'bootstrap'
import { library, dom } from '@fortawesome/fontawesome-svg-core'
import {
  faGraduationCap,
  faChevronDown,
  faEnvelope,
  faLocationDot,
  faChevronCircleLeft,
  faChevronCircleRight,
  faChevronCircleUp,
  faCodeBranch,
  faDownload,
  faEnvelopeOpenText,
  faMagnifyingGlassPlus,
  faPhone,
  faXmark
} from '@fortawesome/free-solid-svg-icons'
import {
  faGithub,
  faLinkedin,
  faTwitter,
  faFacebook,
  faReddit,
  faTumblr,
  faDiaspora,
  faMastodon,
  faWhatsapp,
  faResearchgate,
  faGetPocket
} from '@fortawesome/free-brands-svg-icons'
import feather from 'feather-icons'

import './core'
import './features'
import './sections'
import './pages'

library.add(
  faGraduationCap,
  faChevronDown,
  faEnvelope,
  faLocationDot,
  faChevronCircleLeft,
  faChevronCircleRight,
  faChevronCircleUp,
  faCodeBranch,
  faDownload,
  faEnvelopeOpenText,
  faMagnifyingGlassPlus,
  faPhone,
  faXmark,
  faGithub,
  faLinkedin,
  faTwitter,
  faFacebook,
  faReddit,
  faTumblr,
  faDiaspora,
  faMastodon,
  faWhatsapp,
  faResearchgate,
  faGetPocket
)

dom.watch()
feather.replace()