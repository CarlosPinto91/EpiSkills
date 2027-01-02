[EpiSkills](../../) / [Visualización de datos](../../ejemplos/visualizacion-de-datos/)

# Motion Educator

Una skill de [Zeative](https://github.com/zeative/motion-educator) para crear videos educativos a partir de una pregunta, un artículo o un guion. Primero dibuja las escenas y vincula cada afirmación con su fuente. Tras revisar el guion visual, puedes producir un MP4 con animaciones 3D, narración y subtítulos.

**[Probarla con el estudio sobre dengue y NS1](../../ejemplos/visualizacion-de-datos/motion-educator/)** · [Ver el video](../../ejemplos/visualizacion-de-datos/motion-educator/#demostración-en-30-segundos) · [Leer las instrucciones originales](https://github.com/zeative/motion-educator/blob/7ff07ee71d02ebc31ffc128da5a59351c413b1fd/SKILL.md)

## Qué puedes hacer

| Etapa | Qué puedes comprobar |
| --- | --- |
| Guion científico | ¿Qué midieron los autores y qué sigue siendo una hipótesis? |
| Guion visual | ¿Qué muestra cada escena y qué fuente respalda la explicación? |
| Animación 3D | ¿El acercamiento permite reconocer las estructuras y seguir su interacción? |
| Edición | ¿Los subtítulos dejan ver la imagen y se entiende el mensaje sin sonido? |

Para probarla preparé un [video vertical de 30 segundos](../../ejemplos/visualizacion-de-datos/motion-educator/) sobre anticuerpos contra la proteína NS1 del dengue. En la página del ejemplo puedes reproducir el video, revisar el guion visual y consultar los subtítulos.

## Instalación

Abre la carpeta de tu proyecto en Codex o Claude Code y pídele que ejecute este comando. Necesitas Git y Node.js 20 o posterior.

~~~bash
npx CarlosPinto91/EpiSkills instalar motion-educator
~~~

Abre una sesión nueva en el mismo proyecto. Esta instalación puntual prepara Motion Educator para las dos aplicaciones, conserva tus cambios locales y no activa las actualizaciones automáticas.

Para generar el video, pide al agente que [compruebe el entorno](kit/tools/doctor.mjs) en la carpeta de producción. El motor usa paquetes de Node.js, Playwright con Chromium y FFmpeg. La mezcla de audio requiere Python 3 con NumPy. Puedes empezar con el guion visual y los subtítulos sin contratar un servicio de voz.

## Autoría y licencias

- [**Zeative**](https://github.com/zeative/motion-educator/tree/7ff07ee71d02ebc31ffc128da5a59351c413b1fd) creó Motion Educator. EpiSkills incluye el motor, las referencias, las 16 plantillas y el código de dos ejemplos de la versión [7ff07ee](https://github.com/zeative/motion-educator/commit/7ff07ee71d02ebc31ffc128da5a59351c413b1fd) bajo [licencia MIT](LICENSE). El motor incorpora código de [reanimate](kit/engine/LICENSE-reanimate).
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó la [demostración en español](../../ejemplos/visualizacion-de-datos/motion-educator/). En [SKILL.md](SKILL.md) se acortó únicamente la descripción para que Codex reconozca la skill. Las instrucciones se conservan íntegras. La [galería y los créditos de los recursos externos](https://github.com/zeative/motion-educator/tree/7ff07ee71d02ebc31ffc128da5a59351c413b1fd#licence) se pueden consultar en el proyecto original.
