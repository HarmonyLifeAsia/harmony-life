'use client'

import { useEffect } from 'react'
import { META_PIXEL_ID } from '../_data/site'

export const CONSENT_KEY = 'hl-cookie-consent'
export const CONSENT_EVENT = 'hl-cookie-consent'

// Oficjalny snippet Meta, wstrzykiwany dopiero po zgodzie (baner cookies) albo gdy zgoda jest już zapisana.
function loadPixel() {
  if (document.getElementById('meta-pixel')) return
  const s = document.createElement('script')
  s.id = 'meta-pixel'
  s.textContent = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`
  document.head.appendChild(s)
}

export default function MetaPixel() {
  useEffect(() => {
    const check = () => {
      try {
        if (localStorage.getItem(CONSENT_KEY) === 'accepted') loadPixel()
      } catch {
        /* brak dostępu do localStorage = brak zgody */
      }
    }
    check()
    window.addEventListener(CONSENT_EVENT, check)
    return () => window.removeEventListener(CONSENT_EVENT, check)
  }, [])
  return null
}
