---
title: Política de privacidad
updated: 2026-12-05
---
## Quiénes somos

SARVVIS es una recepción con inteligencia artificial que contesta el teléfono para negocios. Es un producto de RAEM AI, Inc. ("RAEM" o "nosotros"). Esta política explica qué recopila SARVVIS, qué guarda y con quién lo comparte. Está escrita a partir de cómo funciona el software hoy.

Si tiene alguna pregunta, escríbanos a hello@example.com.

## A quién cubre esta política

- **Dueños de negocios** que se registran en SARVVIS y usan su consola.
- **Personas que llaman**: quienes llaman o envían mensajes de texto a un negocio que usa SARVVIS. Cuando usted llama a uno de estos negocios, SARVVIS contesta en nombre de ese negocio.
- **Visitantes** de sarvvis.ai.

## En resumen

- SARVVIS no graba el audio de las llamadas. Guarda una transcripción escrita de cada llamada.
- No vendemos información personal. No mostramos anuncios y no usamos herramientas de analítica ni de rastreo.
- La información de quien llama va al negocio que recibió la llamada y a los proveedores de servicio que aparecen más abajo.
- El personal de RAEM puede ver la información de los negocios y de quienes llaman, para dar soporte y operar el servicio.
- Todavía no hay un calendario de borrado automático. Puede pedirnos por correo que borremos su información.

## Llamadas: qué se dice y qué se guarda

Después de elegir inglés o español, toda persona que llama escucha este aviso antes de que conteste el asistente:

> "Esta llamada puede ser grabada para asegurar la calidad y mejorar nuestro servicio, y puede ser atendida por nuestro asistente automatizado."

Hoy, SARVVIS no hace ni guarda grabaciones de audio de las llamadas. Lo que guarda es texto:

- una transcripción escrita de ambos lados de la llamada, con la hora de cada línea;
- un breve resumen, el motivo de la llamada, cómo terminó, el idioma y cuánto duró.

Para sostener la conversación, la voz de quien llama se envía en tiempo real a nuestro proveedor telefónico y a su servicio de voz a texto, y las respuestas del asistente se convierten en voz. Los proveedores aparecen más abajo.

Si algún día empezamos a guardar el audio de las llamadas, actualizaremos esta política antes de hacerlo.

## Qué recopilamos de quienes llaman

- Su número de teléfono.
- Lo que usted dice en la llamada, como transcripción escrita.
- Los mensajes de texto que intercambia con el negocio a través de SARVVIS, si el negocio usa mensajes con sus clientes.
- Los datos que usted decida dar: su nombre, correo, dirección o unidad de servicio, en qué necesita ayuda y un buen momento para contactarlo.
- El idioma que eligió.
- Si acepta recibir un mensaje de texto: un registro de esa aceptación (cuándo, a qué número y cómo aceptó).
- Si se da de baja de los mensajes: un registro de su baja, para seguir respetándola.
- Un registro de las acciones del asistente, como crear una solicitud o enviar un mensaje.

## Qué recopilamos de los dueños de negocios

- **Su cuenta**: su correo electrónico. El inicio de sesión, con correo y contraseña o con Google, lo maneja Firebase Authentication, un servicio de Google.
- **Su aceptación**: cuándo aceptó estos términos, esta política y los mensajes de alerta, y qué versión aceptó.
- **Datos del negocio que usted nos da**: su teléfono de alertas, el número de transferencia, el número que desvía, su compañía telefónica, su enlace de reservas y sus contactos de emergencia.
- **Lo que SARVVIS aprende de su negocio**:
  - páginas de su sitio web, hasta 25 páginas, leídas por nuestro rastreador "SARVVIS-Learner/1.0", que respeta su archivo robots.txt;
  - su ficha de Google, incluidos el texto y las estrellas de las reseñas (no los nombres de quienes las escribieron);
  - los archivos que usted sube (PDF, PNG o JPG) y el texto que se lee de ellos;
  - el perfil del negocio creado a partir de todo esto, sus versiones guardadas y los datos de búsqueda que se generan con él.
- **Facturación**: sus identificadores de cliente y de suscripción en Stripe, su plan y su estado, las fechas de la prueba y los minutos usados. Usted ingresa su tarjeta en la página de Stripe. Los números de tarjeta nunca llegan a nosotros.
- **Registro para mensajes de texto**, solo si su negocio se registra para enviar mensajes a sus clientes: su nombre legal, EIN, dirección, sitio web y el nombre, correo, teléfono y cargo de un representante se envían a Twilio para el registro ante las operadoras. Solo guardamos el nombre legal y los últimos 4 dígitos del EIN.

## Cómo usamos la información

- Para contestar llamadas y mensajes en nombre del negocio, tomar recados y solicitudes, y marcar las urgentes para el dueño.
- Para enviar a los dueños alertas por mensaje de texto y correo sobre sus llamadas, sus minutos y su factura.
- Para aprender sobre un negocio a partir de su sitio web, su ficha de Google y sus archivos.
- Para cobrar planes, minutos extra y recargas.
- Para mantener el servicio funcionando y seguro, y para dar soporte.

No vendemos información personal. No mostramos anuncios y no usamos herramientas de analítica ni de rastreo.

## Quién puede ver la información

- **El negocio que recibió la llamada.** Los dueños ven sus llamadas, transcripciones, contactos y solicitudes en la consola de SARVVIS. Cada negocio ve solo lo suyo.
- **El personal de RAEM.** Nuestros administradores de la plataforma pueden ver la información de todos los negocios, incluidas las transcripciones, para dar soporte y operar el servicio.
- **Los proveedores de servicio**, que aparecen abajo, y cada uno recibe la información indicada.

## Proveedores de servicio

| Proveedor | Qué hace para SARVVIS | Qué recibe |
|---|---|---|
| Twilio | Llamadas, mensajes de texto, números de teléfono, verificación de líneas, registro para mensajes | El audio de las llamadas en tiempo real, los números de quien llama y del negocio, los mensajes de texto, las alertas al dueño, el tipo de línea del teléfono de alertas del dueño, los datos del registro para mensajes |
| Deepgram, a través de Twilio | Convierte la voz en texto | El audio de quien llama |
| ElevenLabs, a través de Twilio | Convierte en voz las palabras del asistente | Lo que dice el asistente |
| Amazon Polly, a través de Twilio | Dice el menú de idioma y el aviso | Solo esas frases fijas, ninguna información de quien llama |
| Anthropic (Claude) | La inteligencia artificial que conversa y aprende sobre el negocio | Las transcripciones de llamadas y mensajes, el número de quien llama, el perfil del negocio; al aprender: el texto del sitio web, el texto de la ficha de Google, los archivos subidos y su texto, y las respuestas de configuración |
| Google Cloud (Firestore, Cloud Storage, Cloud Run, Cloud Functions, Secret Manager, Logging) | Alojamiento y almacenamiento | Todo lo que guarda SARVVIS |
| Google Vertex AI | Búsqueda en el conocimiento del negocio | Fragmentos del conocimiento del negocio, y la frase de búsqueda que el asistente arma a partir de la pregunta de quien llama |
| Google Places | Encuentra la ficha de Google del negocio | El nombre o el sitio web del negocio como búsqueda; devuelve la ficha y sus reseñas |
| Firebase Authentication (Google) | Inicio de sesión del dueño | El correo del dueño, su contraseña o su cuenta de Google |
| Stripe | Pagos | El identificador del negocio, el correo del dueño, el nombre del negocio, el plan, las recargas y las facturas; la tarjeta que usted ingresa en la página de Stripe |
| Resend | Correo electrónico | El correo del dueño y el asunto y el cuerpo de cada mensaje |
| Google Fonts | Tipografías en la consola de SARVVIS | Su dirección IP y los datos de su navegador al cargar una página de la consola |

## Dónde se guarda la información

Nuestra base de datos y nuestros servidores funcionan en Google Cloud, en la región us-east1, en Estados Unidos. Los datos de búsqueda del conocimiento de un negocio los genera Google Vertex AI en la región us-central1, también en Estados Unidos.

## Cuánto tiempo guardamos la información

Todavía no hay un calendario de borrado automático. Hoy:

- Las transcripciones, contactos, solicitudes, registros de mensajes y el registro de acciones del asistente se guardan sin fecha de fin.
- Cancelar un plan no borra ninguna información.
- El texto de los correos y mensajes de alerta al dueño se borra una vez enviado. Queda un registro de cada envío (a quién se envió y si llegó).
- El texto aprendido de un sitio web, una ficha de Google o un archivo subido se reemplaza cada vez que SARVVIS vuelve a aprender sobre el negocio.
- Una versión codificada del número de quien llama, usada para evitar llamadas en bucle mientras una llamada se pasa al dueño, vence después de una hora.

## Cómo borrar información y sus opciones

- **Archivos subidos**: los dueños pueden borrarlos en la consola. El texto que ya se leyó de un archivo no se elimina en ese mismo momento: puede quedar en el perfil del negocio y en sus versiones guardadas.
- **Su cuenta y la información de su negocio**: todavía no hay un botón para borrarlas. Escriba a hello@example.com desde el correo de su cuenta y la borraremos en un plazo de 30 días, y luego se lo confirmaremos por correo.
- **Personas que llaman**: para pedir que se borre su información, comuníquese con el negocio al que llamó, o escriba a hello@example.com con su número de teléfono y el nombre del negocio. Atendemos las solicitudes de borrado en un plazo de 30 días.
- **Bajas de mensajes**: si usted se dio de baja de los mensajes, guardamos ese registro incluso después de una solicitud de borrado, para seguir respetando su baja.
- **Mensajes**: responda ALTO a cualquier mensaje. Nuestra página de consentimiento de mensajes explica cómo funcionan.

## Mensajes de texto

SARVVIS envía mensajes a quien llama solo si esa persona acepta, y cada mensaje dice cómo darse de baja. Su número de celular y su aceptación para recibir mensajes no se comparten con terceros para sus fines de mercadeo. Nuestra página de consentimiento de mensajes tiene los detalles.

## Seguridad

- Las conexiones con SARVVIS van cifradas: HTTPS para las páginas y WebSockets seguros para el audio de las llamadas.
- Google Cloud cifra los datos guardados de forma predeterminada.
- Cada mensaje de nuestro proveedor telefónico se verifica con una firma válida de Twilio, y cada aviso de pago con una firma válida de Stripe.
- Cada negocio ve solo su propia información en la consola.
- Las contraseñas y claves de nuestros servicios se guardan en Google Secret Manager.
- Nunca manejamos números de tarjeta.

## Este sitio web

sarvvis.ai no usa cookies ni carga scripts, rastreadores o tipografías de otros sitios. Recuerda dos cosas en su navegador: si eligió el modo claro u oscuro y la última foto que le mostró.

La consola de SARVVIS, donde los dueños inician sesión, carga tipografías de Google Fonts, así que Google recibe su dirección IP y los datos de su navegador. La consola no usa analítica ni anuncios.

## Menores de edad

SARVVIS es un servicio para negocios. No está dirigido a menores de edad.

## Cambios a esta política

Cuando esta política cambie, publicaremos la nueva versión en esta página con una nueva fecha. Cada registro guarda qué versión se aceptó.

## Contacto

Escríbanos a hello@example.com.
