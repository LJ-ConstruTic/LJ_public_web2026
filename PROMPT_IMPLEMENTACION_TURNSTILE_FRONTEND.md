# Prompt: integrar Turnstile en el formulario de contacto

Trabaja directamente en este proyecto:

```text
D:\Proyectos\Web_2026_SERGIO\LJ_public_web2026
```

## Objetivo

Implementa de extremo a extremo Cloudflare Turnstile en el formulario público de
contacto para que envíe solicitudes válidas a:

```text
POST https://ap-v2-1.ljconstrutic.com/v2/contact-requests
```

El backend de producción exige `captchaToken`. Una recepción correcta responde
HTTP `202` e incluye `requestId`.

## Forma de trabajo

1. Revisa `AGENTS.md` si existe y ejecuta `git status --short` antes de editar.
2. Conserva cualquier cambio existente del usuario.
3. Inspecciona la implementación actual antes de decidir el parche.
4. No modifiques el backend, no despliegues y no hagas commit salvo petición
   explícita.
5. Implementa, compila, corrige los errores y entrega resultados verificables.

## Estado actual conocido

- `src/environments/environments.prod.ts` ya usa:

  ```ts
  apiBaseUrl: 'https://ap-v2-1.ljconstrutic.com/v2'
  ```

- `src/environments/environments.ts` usa `/v2` mediante proxy en desarrollo.
- `src/app/core/services/contact.service.ts` ya hace POST a
  `/contact-requests`.
- `src/app/core/model/contact-dto.ts` declara `captchaToken`, pero el `FormGroup`
  actual no lo contiene y, por tanto, no se envía realmente.
- El formulario está en:

  ```text
  src/app/components/body/contact/contact.component.ts
  src/app/components/body/contact/contact.component.html
  src/app/components/body/contact/contact.component.scss
  ```

- El estado de envío se gestiona en
  `src/app/store/body/contact.store.ts`.
- El proyecto usa Angular 20, componentes standalone, signals y `@if`.

## Cambios requeridos

### 1. Configuración de entornos

Añade en ambos archivos de entorno:

```ts
captchaEnabled: boolean;
turnstileSiteKey: string;
```

Producción:

```ts
captchaEnabled: true,
turnstileSiteKey: ''
```

Desarrollo:

```ts
captchaEnabled: false,
turnstileSiteKey: ''
```

Si se proporciona una Site Key pública real, colócala solamente en
`turnstileSiteKey` de producción. Si no está disponible, deja el valor vacío e
indica al finalizar la línea exacta pendiente. No inventes una clave.

Nunca añadas `TURNSTILE_SECRET_KEY`, contraseñas SMTP, credenciales de base de
datos ni otros secretos al frontend.

### 2. Componente standalone de Turnstile

Crea preferiblemente:

```text
src/app/components/body/contact/turnstile.component.ts
```

Debe:

- Cargar una sola vez el script oficial
  `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`.
- Evitar scripts duplicados al volver a montar el componente.
- Renderizar explícitamente el widget con la Site Key del entorno.
- Emitir el token al componente padre.
- Emitir un valor vacío al expirar el token o producirse un error.
- Mostrar un mensaje accesible si falta la Site Key o falla la carga.
- Exponer `reset()` para invalidar el token y obtener uno nuevo.
- Eliminar el widget al destruir el componente.
- Evitar acceso inseguro a `window` y `document`.
- No registrar tokens ni información personal.

### 3. Integración con el formulario

Actualiza el componente y su plantilla para:

- Importar y renderizar Turnstile solo cuando `captchaEnabled` sea verdadero.
- Añadir `captchaToken` al `FormGroup` y hacerlo obligatorio únicamente cuando
  CAPTCHA esté habilitado.
- Guardar en el control el token emitido por el widget.
- Impedir el envío si falta el token.
- Enviar el cuerpo completo:

  ```ts
  {
    name,
    phone,
    email,
    message,
    website,
    captchaToken
  }
  ```

- Mantener `website` vacío como honeypot.
- Deshabilitar el botón durante el envío y evitar duplicados.
- Mostrar el mensaje de error expuesto por `ContactStore`.
- Mostrar validación accesible cuando falte el CAPTCHA.
- Después de cada intento HTTP, exitoso o fallido, borrar el token y ejecutar
  `reset()`. Los tokens de Turnstile no deben reutilizarse.
- Tras un éxito, conservar la limpieza del formulario y la confirmación actual.

El DTO y el formulario deben coincidir. No uses un cast para ocultar que falta
`captchaToken` en el `FormGroup`.

### 4. Errores y seguridad

- Conserva el manejo existente de `CAPTCHA_REQUIRED` y `CAPTCHA_INVALID`.
- No uses `bypassSecurityTrust...` para cargar el widget.
- No uses modo `no-cors`.
- Envía el token dentro del JSON del POST, nunca por query string.
- Elimina o evita logs con nombre, correo, teléfono, mensaje o token.
- Mantén exactamente esta base de API:

  ```text
  https://ap-v2-1.ljconstrutic.com/v2
  ```

### 5. CSP externa

Revisa si el repositorio contiene una CSP de producción. Si existe, amplíala sin
eliminar sus fuentes actuales. Si se administra en el servidor, informa que debe
permitir, según corresponda:

```text
connect-src https://ap-v2-1.ljconstrutic.com https://challenges.cloudflare.com
script-src https://challenges.cloudflare.com
frame-src https://challenges.cloudflare.com
```

## Validación obligatoria

Ejecuta desde la raíz del frontend:

```powershell
npm.cmd run build
```

Si hay pruebas unitarias relacionadas y pueden ejecutarse de forma no interactiva,
ejecútalas también. No afirmes que el CAPTCHA real funciona sin Site Key válida y
sin el dominio autorizado en Cloudflare.

Comprueba además que:

- La build de producción sustituye `environments.ts` por
  `environments.prod.ts`.
- La URL final sea
  `https://ap-v2-1.ljconstrutic.com/v2/contact-requests`.
- El JSON incluya `captchaToken`.
- El token se elimine y el widget se reinicie tras cada intento.
- No haya secretos ni datos personales en logs.

## Pendientes externos que debes comunicar

1. Introducir la Site Key pública real en `environments.prod.ts`, si no fue
   proporcionada.
2. Autorizar en Cloudflare Turnstile:

   ```text
   ljconstrutic.com
   www.ljconstrutic.com
   ```

3. Mantener la clave secreta únicamente en `/etc/lj-new-api/api.env` como
   `TURNSTILE_SECRET_KEY`.
4. Autorizar en el CORS del backend los orígenes HTTPS exactos del frontend.

## Entrega final

Indica de forma concisa:

- Archivos creados y modificados.
- Comportamiento implementado.
- Resultado exacto del build y las pruebas.
- Pendientes externos: Site Key, CORS, CSP o dominios de Cloudflare.
- No publiques, despliegues ni hagas commit salvo solicitud explícita.

