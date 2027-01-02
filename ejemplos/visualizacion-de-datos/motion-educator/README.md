[EpiSkills](../../../) / [Visualización de datos](../) / [Motion Educator](../../../skills/motion-educator/)

# ¿Cómo explicar en 30 segundos un estudio sobre la vacuna contra el dengue?

Usé [Motion Educator](../../../skills/motion-educator/SKILL.md) en Codex para distinguir lo que se observó en células en cultivo de lo que habría que confirmar en pacientes. El punto de partida fue el [estudio de Mayuri Sharma, Dustin R. Glasner y colaboradores](https://www.harrisresearchprogram.org/s/jiz081-n7g4.pdf) sobre los anticuerpos contra la proteína NS1 tras la vacunación con TAK-003.

**[Instalar en Codex o Claude Code](../../../skills/motion-educator/#instalación)** · [Copiar la instrucción](#repite-la-prueba-en-codex-o-claude-code) · [Abrir el guion visual en PDF](guion-visual.pdf)

## Demostración en 30 segundos

https://github.com/user-attachments/assets/5e3b725c-4b28-4590-8cff-765cdb04ed90

[Descargar el video en MP4](dengue-ns1.mp4?raw=true) · [Consultar los subtítulos](dengue.srt)

Usé Motion Educator para el guion visual y la animación 3D. Generé la narración por separado con [edge-tts](https://github.com/rany2/edge-tts) y la voz mexicana Dalia de Microsoft. Sincronicé los planos y los subtítulos con los tiempos de cada palabra. Ahora la edición de EpiSkills permite [generar esa voz desde Motion Educator](../../../skills/motion-educator/#narración-gratuita-con-edge-tts).

## Repite la prueba en Codex o Claude Code

1. En la carpeta del proyecto, pide a tu agente que ejecute `npx CarlosPinto91/EpiSkills instalar motion-educator`. Abre una sesión nueva en esa carpeta.
2. Copia esta instrucción. Incluye el enlace al [archivo de entrada](storyboard.json) con los tiempos, las fuentes y los dibujos de cada escena.

~~~text
Usa Motion Educator para explicar en español el estudio de Sharma, Glasner y colaboradores sobre TAK-003 y la proteína NS1 del dengue.

Toma como punto de partida este guion visual de EpiSkills
https://raw.githubusercontent.com/CarlosPinto91/EpiSkills/main/ejemplos/visualizacion-de-datos/motion-educator/storyboard.json

Usa la plantilla Micro en formato vertical 9:16. Conserva los 30 segundos, la iluminación naranja y los subtítulos bajos. Ilustra en 3D cómo un anticuerpo se aproxima a NS1 y muestra el glucocáliz endotelial. Distingue el resultado en cultivo de la hipótesis sobre el riesgo de choque en pacientes.

Comprueba las fuentes y muéstrame el guion visual antes de animar. Tras mi aprobación, usa Edge TTS con la voz es-MX-DaliaNeural a -9 %. Graba una sola toma y sincroniza los subtítulos con cada palabra.
~~~

3. Compara el guion con el [PDF de referencia](guion-visual.pdf). Cuando lo apruebes, pide que genere el MP4. El [guion de ejemplo](storyboard.json) ya tiene configurada la voz de Dalia. Las pausas están ajustadas a la toma de prueba de 30 segundos. Comprueba la duración si cambias el texto o la voz.

Edge TTS requiere conexión a internet y envía el texto a Microsoft. Puedes pedir solo subtítulos si prefieres omitir la locución.

## Comprueba el resultado

| Momento | Qué debería quedar claro | Dónde contrastarlo |
| --- | --- | --- |
| 0 a 18 s | La vacuna indujo anticuerpos IgG contra NS1. La unión en 3D ilustra el reconocimiento de la proteína. | [Figura 1 del artículo](https://www.harrisresearchprogram.org/s/jiz081-n7g4.pdf#page=4) y [estructura de referencia de una IgG humana](https://www.rcsb.org/structure/1HZH). |
| 18 a 24 s | En células endoteliales humanas en cultivo, el suero de personas vacunadas limitó el aumento de permeabilidad inducido por NS1 y ayudó a preservar componentes del glucocáliz. | [Figura 3](https://www.harrisresearchprogram.org/s/jiz081-n7g4.pdf#page=6) y [figura 6](https://www.harrisresearchprogram.org/s/jiz081-n7g4.pdf#page=9). |
| 24 a 30 s | Una menor fuga de plasma podría ayudar a conservar el volumen circulante y reducir el riesgo de choque. El estudio no evaluó ese desenlace clínico. | [Discusión del estudio](https://www.harrisresearchprogram.org/s/jiz081-n7g4.pdf#page=9) y [características del dengue grave según los CDC](https://www.cdc.gov/dengue/es/hcp/clinical-signs/caracteristicas-clinicas-del-dengue.html). |

La prueba de EpiSkills usa la plantilla [Micro](../../../skills/motion-educator/templates/micro/template.md) y reproduce el guion en 12 planos y 36 viñetas. El video usa una adaptación de esa plantilla. La posición de las moléculas es ilustrativa. El estudio no determinó esa estructura tridimensional.

[Consultar la publicación original](https://doi.org/10.1093/infdis/jiz081)
