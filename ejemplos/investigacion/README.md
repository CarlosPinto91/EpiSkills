[EpiSkills](../../) / Ejemplos

## Investigación clínica y epidemiológica

**[¿El 71 % corresponde a todo el estudio?](#el-informe-de-monteluz)** En este ejercicio, `verify-refs` confirmó la referencia y Claim Fidelity dejó el porcentaje pendiente de revisión. Para decidir qué escribir hubo que abrir la [tabla 2 del estudio](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2).

### Instalar solo estas tres skills

Abre una terminal en la carpeta del proyecto con Git y Node.js 20 o posterior. Ejecuta una vez el mismo comando para Codex y Claude Code.

~~~bash
npx CarlosPinto91/EpiSkills instalar citas
~~~

El comando instala `verify-refs`, `fulltext-retrieval` y `self-review` en el proyecto, sin programar actualizaciones. **Claim Fidelity viene dentro de verify-refs**. Abre una sesión nueva en el asistente que uses. Para los scripts del ejercicio necesitas Python 3.10 o posterior.

<!-- episkills:inicio -->

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">Ejemplo</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="../../skills/fulltext-retrieval/"><img src="../../recursos/automaticos/fulltext-retrieval.png" width="48" height="48" alt="Full-Text Retrieval" align="center"></a> &nbsp; <strong><a href="../../skills/fulltext-retrieval/">Full-Text Retrieval</a></strong></td>
    <td width="420" valign="middle">Localizar el estudio original y abrir la tabla 2.</td>
    <td width="150" valign="middle" nowrap><a href="fulltext-retrieval/">Probar</a>&nbsp;|&nbsp;<a href="../../skills/fulltext-retrieval/SKILL.md">Código</a></td>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="../../skills/self-review/"><img src="../../recursos/automaticos/self-review.png" width="48" height="48" alt="Self-Review" align="center"></a> &nbsp; <strong><a href="../../skills/self-review/">Self-Review</a></strong></td>
    <td width="420" valign="middle">Corregir el dato global sin perder el resultado por edad.</td>
    <td width="150" valign="middle" nowrap><a href="self-review/">Probar</a>&nbsp;|&nbsp;<a href="../../skills/self-review/SKILL.md">Código</a></td>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="../../skills/verify-refs/"><img src="../../recursos/automaticos/verify-refs.png" width="48" height="48" alt="Verify Refs" align="center"></a> &nbsp; <strong><a href="../../skills/verify-refs/">Verify Refs</a></strong></td>
    <td width="420" valign="middle">La referencia es correcta. ¿La fuente respalda el 71 %?</td>
    <td width="150" valign="middle" nowrap><a href="verify-refs/">Probar</a>&nbsp;|&nbsp;<a href="../../skills/verify-refs/SKILL.md">Código</a></td>
  </tr>
</table>

<!-- episkills:fin -->

### El informe de Monteluz

El Instituto de Salud Pública de Monteluz es ficticio. El borrador contiene un error deliberado. El artículo y las cifras son reales.

**[Descarga el ejercicio completo](Practica-Monteluz.zip?raw=true)** · [Borrador en Word](informe.docx?raw=true) · [Informe con control de cambios](Informe-Monteluz.docx?raw=true) · [Solución en PDF](Ejercicio-Monteluz.pdf)

1. Descomprime los archivos. Abre el [borrador](informe.docx?raw=true) y la [bibliografía](referencias.bib). El [fragmento en Markdown](informe.md) contiene la frase que se usó para probar Claim Fidelity.
2. Usa esta instrucción con las skills instaladas. Reserva la solución para el final.

> Revisa el informe de Monteluz. Con verify-refs, comprueba la referencia de referencias.bib. Usa fulltext-retrieval para localizar el artículo de articulo.tsv. Vincula el párrafo de resultados con la fuente mediante Claim Fidelity. Con self-review, busca el 71 % en la tabla original y dime a qué grupo corresponde. Enséñame la fila y la columna. Si no puedes leer el texto completo, deja el dato pendiente. Propón la corrección sin modificar el documento por tu cuenta.

3. Compara las filas del análisis global y del grupo de 60 años o más en la [tabla original](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2). Puedes comprobar los datos con la [extracción en CSV](tabla-2.csv).
4. En Word, abre el documento con control de cambios y elige **Revisar**. Decide si aceptas la sustitución de acuerdo con la población que describe el informe.

<p align="center"><a href="demostracion.gif"><img src="demostracion.gif" width="440" alt="Recreación en Codex y Word. El análisis global muestra una reducción del 58 % frente al placebo. El 71 % corresponde a las personas de 60 años o más."></a></p>

La animación recrea el proceso en 28 segundos. La revisión técnica usó la bibliografía, la frase del borrador y el texto completo en PubMed Central. La [guía de Citely](https://citely.ai/posts/how-to-check-if-an-ai-generated-citation-is-real-2026-guide) sirvió de referencia para comprobar la identidad bibliográfica.

**Créditos.** Las tres skills proceden de [MedSci Skills, de Aperivue](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c). Cada carpeta incluye la licencia MIT. Carlos Andrés Pinto Díaz preparó el ejercicio de Monteluz para EpiSkills.
