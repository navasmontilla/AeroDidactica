<p align="center">
  <img src="docs/img/aerodidactica-logo.svg" width="440"
       alt="AeroDidáctica — simulador académico de flujo. Unizar.">
</p>

Simulador de flujo alrededor de cuerpos bidimensionales, pensado para la docencia de Mecánica de Fluidos y Aerodinámica. Se ejecuta íntegramente en el navegador, sin instalación ni servidor, y permite modificar en tiempo real la geometría, el ángulo de ataque, el número de Reynolds o de Mach y la resolución de la malla, viendo cómo responde el flujo.

**[▶ Abrir el simulador](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html)**

![La herramienta completa: campo de velocidad con líneas de corriente y partículas, distribución de presiones sobre el perfil, gráfica de Cp, perfil de capa límite y coeficiente de fricción, y el panel de controles](docs/img/captura-completa.png)

*NACA 2412 a 8° con pared sin deslizamiento. Todos los controles actúan en caliente: el flujo no se reinicia al moverlos.*

Resuelve las ecuaciones de **Navier-Stokes incompresibles** o las de **Euler compresibles** sobre una malla de tipo O **conforme**, ajustada exactamente a la superficie del cuerpo.

## Qué permite hacer

- **Tres modelos.** Navier-Stokes incompresible, Euler compresible o flujo potencial sobre la misma malla, y pared con o sin deslizamiento
- **Cuatro geometrías.** Perfil NACA de 4 dígitos, placa plana de espesor variable, cilindro y proyectil, cada una con sus parámetros propios.
- **Ver el flujo.** Líneas de corriente, partículas, trazador pasivo inyectado con el ratón y mapas de velocidad, presión, presión total, vorticidad, Mach local o schlieren numérico.
- **Medir.** Distribución de Cp sobre el cuerpo, perfil de capa límite y punto de separación, puntos de remanso detectados automáticamente, circulación frente a Kutta-Joukowski, polar Cl-α y series temporales con una sonda.
- **Recorrer regímenes.** Desde la estela adherida y la calle de Kármán hasta el Mach crítico, la onda de choque en el extradós y la onda de proa supersónica.
- **Llevarse el resultado.** Figuras en PNG, datos en CSV y un enlace que reproduce exactamente el caso.

![NACA 2412 a M = 0,85: zona supersónica y onda de choque en el extradós](docs/img/captura-euler.png)

*Régimen transónico: la zona amarilla es supersónica y la caída brusca de Cp marca la onda de choque.*

## Documentación

| Página | Contenido |
|---|---|
| [1. Modelos matemáticos y numéricos](docs/01-modelo.md) | Ecuaciones, generación de malla, discretización, condiciones de contorno |
| [2. Guía de uso](docs/02-uso.md) | Controles, visualizaciones, herramientas de análisis y actividades docentes |
| [3. Casos de validación](docs/03-validacion.md) | Comparación con la bibliografía y con solución analítica, orden de convergencia, gráficas |
| [4. Limitaciones y trabajo futuro](docs/04-limitaciones.md) | Qué no modela, errores conocidos, mejoras pendientes |

## Instalación

Ninguna. Se abre `aerodidactica.html` en un navegador de escritorio.

Este repositorio se publica con GitHub Pages desde la rama `main` y la carpeta raíz, de modo que el simulador queda accesible en `https://navasmontilla.github.io/AeroDidactica/aerodidactica.html` sin ningún otro paso.

## Estado de la validación

Resumen de lo contrastado con datos publicados, con el detalle en la [página de validación](docs/03-validacion.md):

| Caso | Acuerdo |
|---|---|
| Cilindro, Navier-Stokes, Re = 20 a 100 | bueno (Cd dentro del rango publicado; St un 3 % bajo) |
| Placa plana frente a Blasius, Re = 2000 | muy bueno (perfiles colapsan; arrastre de fricción +3 %) |
| NACA 0012, Navier-Stokes, Re = 1000 | bueno (Cl y Cd a pocos puntos porcentuales) |
| Cilindro, Euler supersónico, M = 2 y 3 | muy bueno (presión de remanso y onda de proa) |
| NACA 0012, Euler transónico, M = 0,8 | bueno en las cinco mallas (Cl −1,9 %, Cd +2,1 %) |
| Posición del choque transónico | convergencia interna verificada; comparación cualitativa |
| Euler subsónico (paradoja de d'Alembert) | deficiente: arrastre espurio apreciable |
| Pared con deslizamiento, Navier-Stokes | razonable tras corregir el término de curvatura |
| Cilindro, flujo potencial | exacto (Cl y Cd nulos a precisión de máquina; Cp converge a orden 1,00) |
| Perfiles, flujo potencial | muy bueno (pendiente de sustentación a 0,4–1,5 % de la teoría; α₀ a 0,07°) |

## Advertencia

Es una herramienta **didáctica**. El flujo es bidimensional y laminar, sin modelo de turbulencia, y con mallas gruesas la viscosidad numérica no es despreciable. Los coeficientes que ofrece son orientativos y no deben usarse como datos de diseño.

## Autoría

<img src="docs/img/logo-eupt.png" alt="Escuela Universitaria Politécnica de Teruel" height="52"> &nbsp;&nbsp; <img src="docs/img/logo-dctmf.png" alt="Departamento de Ciencia y Tecnología de Materiales y Fluidos" height="52">

A. Navas Montilla · P. Vallés Oliván

Departamento de Ciencia y Tecnología de Materiales y Fluidos · Escuela Universitaria Politécnica de Teruel · Universidad de Zaragoza

## Uso de IA generativa

El código, los casos de validación y esta documentación se desarrollaron con asistencia de Claude (Anthropic). Los autores revisaron el resultado y asumen la responsabilidad sobre su contenido.
