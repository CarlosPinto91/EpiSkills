[EpiSkills](../../../) / [Investigación clínica y epidemiológica](../)

# Verificación de citas y datos

Tres skills de [Yoojin Nam](https://github.com/Yoojin-nam) para comprobar las referencias de un documento, buscar los artículos completos y contrastar las cifras con los resultados publicados. Nam, del [Departamento de Radiología del Asan Medical Center de Seúl](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CITATION.cff), creó [MedSci Skills](https://github.com/Aperivue/medsci-skills), una colección de herramientas para investigación clínica.

**[Probarlas con el informe de Monteluz](ejemplo/)** · [Ver la demostración](ejemplo/#demostración-en-20-segundos) · [Leer las instrucciones originales](#qué-revisa-cada-skill)

## Qué revisa cada skill

| Skill | Qué puedes comprobar | Instrucciones originales |
| --- | --- | --- |
| [Verify Refs](../../../skills/verify-refs/) | ¿El DOI, el título y los autores corresponden al mismo artículo? Claim Fidelity vincula las afirmaciones que identifica con sus fuentes y señala qué queda por revisar. | [verify-refs](../../../skills/verify-refs/SKILL.md) |
| [Full-Text Retrieval](../../../skills/fulltext-retrieval/) | ¿Hay una copia de acceso abierto que permita consultar las tablas? La skill registra qué artículos quedan pendientes. | [fulltext-retrieval](../../../skills/fulltext-retrieval/SKILL.md) |
| [Self-Review](../../../skills/self-review/) | ¿La cifra del borrador corresponde a la misma población, intervención y comparación que describe el artículo? | [self-review](../../../skills/self-review/SKILL.md) |

<a name="ejemplo"></a>

Para probar las tres skills preparé un informe de prevención de la diabetes tipo 2. En el [ejercicio de Monteluz](ejemplo/) puedes adjuntar el borrador de Word, repetir la revisión y comparar tu decisión con la tabla del estudio original.

<a name="instalar-las-tres-skills"></a>

## Instalación

Para instalar las tres skills juntas, abre la carpeta del proyecto en Codex o Claude Code y pídele que ejecute este comando. Necesitas Git y Node.js 20 o posterior.

~~~bash
npx CarlosPinto91/EpiSkills instalar citas
~~~

Abre una sesión nueva en el proyecto. Los scripts del ejercicio requieren Python 3.10 o posterior. Esta instalación puntual prepara las dos aplicaciones y conserva tus cambios locales sin activar actualizaciones automáticas.

## Autoría y licencia

- [**Yoojin Nam**](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CONTRIBUTORS.md#maintainer) creó y mantiene [MedSci Skills](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c). Las tres skills proceden de la [versión 7.0.0](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CITATION.cff), con [licencia MIT de Aperivue](../../../skills/verify-refs/LICENSE.txt).
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó el informe de Monteluz y la demostración en español para EpiSkills. La [guía de Citely](https://citely.ai/posts/how-to-check-if-an-ai-generated-citation-is-real-2026-guide) orientó la revisión de las referencias.
