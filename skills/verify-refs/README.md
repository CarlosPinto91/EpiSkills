[EpiSkills](../../) / [Investigación clínica y epidemiológica](../../ejemplos/investigacion/) / [Verificación de citas y datos](../../ejemplos/investigacion/citas/)

# Verify Refs

Usa PubMed, Crossref y OpenAlex para contrastar los datos bibliográficos. Incluye **Claim Fidelity**, que crea una tabla con las frases detectadas y la evidencia disponible. Una referencia con estado `OK` puede tener una cifra `not_assessed`.

**[Probar con el informe de Monteluz](../../ejemplos/investigacion/citas/verify-refs/)** · [Instalar las tres skills](../../ejemplos/investigacion/citas/#instalar-las-tres-skills) · [Instrucciones de la skill](SKILL.md)

## Instalar solo Verify Refs

Abre la terminal en la carpeta del proyecto con Git y Node.js 20 o posterior. El mismo comando prepara Codex y Claude Code.

~~~bash
npx CarlosPinto91/EpiSkills instalar verify-refs
~~~

Abre una sesión nueva en el proyecto. Los scripts de este ejercicio usan Python 3.10 o posterior.

## Instrucción de ejemplo

> Comprueba referencias.bib y vincula la frase de informe.md con el texto completo mediante Claim Fidelity. Separa el resultado bibliográfico de la evaluación de la cifra.

## Procedencia

[Aperivue, MedSci Skills, revisión 912ef1f](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c/skills/verify-refs) · [Licencia MIT](LICENSE.txt). EpiSkills conserva las instrucciones, el código y los recursos de ejecución. Las pruebas de desarrollo están en el proyecto de origen. La guía en español y el caso ficticio de Monteluz se prepararon para EpiSkills.
