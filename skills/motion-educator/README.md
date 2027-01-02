[EpiSkills](../../) / [Visualización de datos](../../ejemplos/visualizacion-de-datos/)

# Motion Educator

Una skill de [Zeative](https://github.com/zeative/motion-educator) para crear videos educativos a partir de una pregunta, un artículo o un guion. Primero dibuja las escenas y vincula cada afirmación con su fuente. Tras revisar el guion visual, puedes producir un MP4 con animaciones 3D, narración y subtítulos. La versión de EpiSkills ofrece narración gratuita con **Edge TTS**.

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

## Narración gratuita con Edge TTS

Con la skill instalada, puedes pedirle al agente que use la voz del ejemplo.

> Usa Motion Educator con Edge TTS. Narra en español de México con la voz Dalia, un 9 % más despacio. Genera una sola toma y sincroniza los planos y los subtítulos con cada palabra.

[Edge TTS](https://github.com/rany2/edge-tts) funciona en línea sin clave de API. Envía el texto de la locución al servicio de voz de Microsoft. Para guiones confidenciales puedes trabajar con subtítulos o importar una grabación local.

<details>
<summary>Configuración y comandos para el proyecto de video</summary>

En el entorno de Python del proyecto, instala la dependencia opcional una vez. Si usas otro intérprete, indica su ruta en la variable `PYTHON`.

~~~bash
python -m pip install --upgrade edge-tts
python -m edge_tts --list-voices
~~~

En `storyboard.json`, configura el campo `voice` y escribe la narración de cada plano en `shots[].voice`.

~~~json
{
  "voice": {
    "backend": "edge",
    "voice_id": "es-MX-DaliaNeural",
    "language": "es-MX",
    "rate": "-9%",
    "pitch": "+0Hz"
  }
}
~~~

Una vez aprobado el guion visual, ejecuta estos comandos desde la carpeta de producción. Sustituye `dengue` por el nombre del video.

~~~bash
node kit/tools/doctor.mjs
node kit/audio/voice.mjs films/dengue --generate
node kit/audio/voice.mjs films/dengue
~~~

El motor genera el MP3, los tiempos por palabra y los subtítulos SRT en `films/dengue/voice/`. Ajusta la duración de los planos en el guion visual al ritmo de la voz. Si el proyecto ya contiene una copia anterior de `kit/`, actualiza esa copia o empieza en una carpeta nueva. [Guía de opciones de voz](references/voice.md#free-narration-with-edge-tts).

</details>

## Autoría y licencias

- [**Zeative**](https://github.com/zeative/motion-educator/tree/7ff07ee71d02ebc31ffc128da5a59351c413b1fd) creó Motion Educator. EpiSkills incluye el motor, las referencias, las 16 plantillas y el código de dos ejemplos de la versión [7ff07ee](https://github.com/zeative/motion-educator/commit/7ff07ee71d02ebc31ffc128da5a59351c413b1fd) bajo [licencia MIT](LICENSE). El motor incorpora código de [reanimate](kit/engine/LICENSE-reanimate).
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó la [demostración en español](../../ejemplos/visualizacion-de-datos/motion-educator/). Esta edición de EpiSkills adapta [las instrucciones](SKILL.md) e incorpora la opción de voz con [edge-tts](https://github.com/rany2/edge-tts), inspirada en [Paper2Video](https://github.com/Lunamos/paper2video/blob/a8c966b1439dd41d38abbab2a309cb2415cf409f/skills/paper2video/reference/voice.md). La [galería y los créditos de los recursos externos](https://github.com/zeative/motion-educator/tree/7ff07ee71d02ebc31ffc128da5a59351c413b1fd#licence) se pueden consultar en el proyecto original.
