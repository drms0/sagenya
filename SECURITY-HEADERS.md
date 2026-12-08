# Cabeceras de seguridad recomendadas (pendientes de aplicar)

GitHub Pages **no permite configurar cabeceras HTTP de respuesta personalizadas** — no hay acceso a la configuración del servidor ni a un archivo tipo `_headers` (como sí existe en Netlify/Cloudflare Pages). Por eso estas cabeceras no están activas hoy en `sagenya.sbs`. Quedan documentadas aquí para aplicarlas si el sitio migra a un hosting que las soporte (Cloudflare Pages, Netlify, un servidor propio con nginx, etc.).

## Cabeceras recomendadas

```
Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://api.web3forms.com; form-action 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
X-Frame-Options: DENY
```

### Por qué cada una
- **CSP**: el sitio no carga nada externo salvo el POST al endpoint de Web3Forms (`connect-src`/`form-action`) y el favicon/imagen social servidos desde el propio dominio. `'unsafe-inline'` es necesario para `style`/`script` porque el sitio usa CSS y JS inline (decisión de diseño: cero dependencias externas, cero build step) — si en el futuro se externalizan a archivos `.css`/`.js`, se puede quitar `'unsafe-inline'` y usar nonces o hashes.
- **X-Content-Type-Options**: evita que el navegador intente adivinar el tipo de contenido de un archivo (protección contra ciertos ataques de MIME sniffing).
- **Referrer-Policy**: no filtra la URL completa (que podría incluir datos de sesión en query strings) a sitios externos.
- **Permissions-Policy**: el sitio no necesita geolocalización, micrófono ni cámara — se desactivan explícitamente.
- **X-Frame-Options**: evita que el sitio se cargue dentro de un `<iframe>` de otro dominio (clickjacking).

## Notas
- No se incluye `Strict-Transport-Security` (HSTS) en esta lista porque GitHub Pages ya la aplica automáticamente para dominios con HTTPS forzado.
- Si se agrega hCaptcha al formulario de contacto más adelante, habrá que ampliar `script-src`/`frame-src`/`connect-src` de la CSP para incluir los dominios de hCaptcha.
