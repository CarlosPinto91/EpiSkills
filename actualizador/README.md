[← Volver a EpiSkills](../)

# Actualizaciones automáticas de EpiSkills

## Instalación puntual

En la carpeta de tu proyecto, con Git y Node.js 20 o posterior, ejecuta `npx CarlosPinto91/EpiSkills instalar`. Para elegir una sola skill, añade su identificador, por ejemplo `npx CarlosPinto91/EpiSkills instalar roast-my-chart`. El grupo `instalar citas` incluye [las tres skills del ejercicio de Monteluz](../ejemplos/investigacion/citas/).

Una sola descarga por skill sirve para los dos destinos del proyecto. Codex lee `.agents/skills/` y Claude Code lee `.claude/skills/`. Abre una sesión nueva para que tu asistente detecte los archivos. Repite el comando para actualizar la selección. Si ya tienes una suscripción, se mantiene su alcance y horario.

## Activar la suscripción

Abre Codex o Claude Code en la carpeta de tu proyecto y pídele que ejecute este comando. También puedes ejecutarlo en una terminal. Necesitas [Node.js 20 o posterior](https://nodejs.org/es/download), [Git](https://git-scm.com/downloads) y conexión a GitHub.

```bash
npx CarlosPinto91/EpiSkills
```

Desde el chat, si no hay un menú interactivo, EpiSkills identifica la aplicación por la sesión de Codex o Claude Code e instala las skills allí. Si después ejecutas el mismo comando desde la otra aplicación, las dos compartirán una sola tarea de actualización.

En la terminal, elige **1** para Codex, **2** para Claude Code o **3** para las dos aplicaciones. Pulsa Enter sin elegir para cancelar. Si no se puede identificar el chat, abre una terminal para elegir. También puedes especificar el destino con `codex`, `claude` o `ambos` al final del comando.

El comando instala todas las skills y programa una revisión según el [horario semanal de EpiSkills](../horario.json), en la hora local de tu equipo. Actívalo una vez por proyecto y por equipo. Si cambias de herramienta, se conservan las copias de la anterior.

**Si instalaste la versión 1.0 o 1.1**, el horario quedó fijo en tu equipo. Ejecuta el comando una última vez en cada proyecto y elige tu herramienta. Desde la versión 1.2, los cambios de horario se aplican automáticamente.

| Herramienta | Carpeta dentro del proyecto |
| --- | --- |
| Codex | `.agents/skills/` |
| Claude Code | `.claude/skills/` |

La actualización funciona aunque las aplicaciones estén cerradas. Para usar una skill recién descargada, abre una sesión nueva en el proyecto. Claude en la web requiere una instalación manual.

## Cómo cambia el horario

En cada revisión, EpiSkills descarga las novedades y consulta [`horario.json`](../horario.json) en la rama `main`. Si el horario cambió, ajusta la misma tarea para las próximas revisiones. Por ejemplo, si el horario pasa del jueves al domingo, el equipo se entera en la revisión del jueves y vuelve a revisar el domingo. Puedes adelantar la consulta con `actualizar`.

Para cambiar el horario de todo el catálogo, edita únicamente [`horario.json`](../horario.json) y guarda el cambio en `main`. Usa `dia` para el día de la semana en español y `hora` para la hora local en formato de 24 horas, de `00:00` a `23:59`. Cada equipo usa su propia zona horaria.

[GitHub Actions](https://github.com/CarlosPinto91/EpiSkills/actions/workflows/horario-readme.yml) actualiza el día y la hora del README al guardar un horario válido. Si el archivo contiene un error, el README conserva el último horario publicado.

El archivo solo admite esos dos campos. Si falta o contiene datos inválidos, EpiSkills conserva el último horario válido y registra un aviso en `estado`. En una instalación nueva sin horario válido, usa el jueves a las 11:00 a. m. hasta la siguiente revisión.

## Consultar el estado

Ejecuta los siguientes comandos desde la misma carpeta del proyecto. Este muestra las herramientas elegidas, el horario local, si se siguen los cambios de GitHub y el resultado de la última revisión.

```bash
npx CarlosPinto91/EpiSkills estado
```

## Buscar novedades ahora

Puedes adelantar la revisión sin cambiar la hora de las siguientes.

```bash
npx CarlosPinto91/EpiSkills actualizar
```

## Desactivar

```bash
npx CarlosPinto91/EpiSkills desactivar
```

El comando quita la tarea programada y conserva las skills instaladas. Si vas a mover el proyecto o a cambiar la ruta de Node.js, desactiva las actualizaciones antes del cambio y vuelve a activarlas después.

## Qué se actualiza

Activa esta opción solo si confías en el contenido que se publique en [`skills/` de la rama principal](../skills/). Cada revisión incorpora las skills nuevas y las versiones actualizadas, incluidos los archivos de apoyo y los scripts que contengan. El actualizador copia estos archivos sin ejecutar los scripts. El programa que realiza la revisión queda fijado en la versión que instalaste.

- **Cambios locales.** Si editaste una copia, se conserva. El comando `estado` te indica qué skill revisar. También se conservan las skills retiradas del catálogo y las que `skills-lock.json` identifica como procedentes de otro repositorio.
- **Archivos del proyecto.** El actualizador consulta `skills-lock.json` si existe y guarda su propio registro en `~/.episkills/EpiSkills-…/`. No modifica el archivo de instalación manual. Las descargas se verifican antes de sustituir una copia.
- **Publicación.** Cada carpeta `skills/<nombre>/` debe incluir un `SKILL.md` con el mismo `name`. El límite por skill es de 32 MiB. Usa archivos normales y evita enlaces simbólicos, archivos ocultos y nombres reservados de Windows.

## Si no llegan las novedades

La tarea se ejecuta con tu cuenta de usuario. Necesita una sesión disponible, conexión a internet y acceso de escritura al proyecto. Si el equipo está apagado o sin conexión, puedes usar `actualizar` al volver o esperar la siguiente revisión.

El comando `estado` lee la configuración local. Si la fecha de la última revisión no cambia, busca el identificador que muestra en el Programador de tareas de Windows, en `~/Library/LaunchAgents/` de macOS o en los temporizadores de `systemd --user` de Linux. Si la tarea se eliminó, desactiva las actualizaciones y vuelve a ejecutar el comando de instalación.
