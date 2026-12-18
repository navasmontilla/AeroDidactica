<p align="center">
  <img src="docs/img/aerodidactica-logo.svg" width="440"
       alt="AeroDidáctica — simulador académico de flujo. Unizar.">
</p>

Simulador de flujo alrededor de cuerpos bidimensionales, pensado para la docencia de Mecánica de Fluidos y Aerodinámica. Se ejecuta íntegramente en el navegador, sin instalación ni servidor, y permite modificar en tiempo real la geometría, el ángulo de ataque, el número de Reynolds o de Mach y la resolución de la malla, viendo cómo responde el flujo.

**[▶ Abrir el simulador](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html)**

![NACA 2412 a 8° con líneas de corriente, partículas, distribución de presiones y contorno de circulación](docs/img/captura-ns.png)

Resuelve las ecuaciones de **Navier-Stokes incompresibles** o las de **Euler compresibles** sobre una malla de tipo O **conforme**, ajustada exactamente a la superficie del cuerpo.

## Qué permite hacer

- Elegir entre perfil NACA de 4 dígitos, placa plana de espesor variable, cilindro y proyectil bidimensional.
- Alternar entre pared con y sin deslizamiento, para aislar el efecto de la capa límite.
- Ver líneas de corriente, partículas trazadoras y mapas de presión, velocidad, vorticidad, Mach local o schlieren numérico.
- Analizar la distribución de presiones sobre el cuerpo, la capa límite y los puntos de separación, y la circulación frente al teorema de Kutta-Joukowski.
- Calcular automáticamente la polar Cl-α, Cd-α y Cl-Cd, con la teoría de perfiles delgados superpuesta.
- Estudiar el régimen transónico y supersónico: ondas de choque, Mach crítico y onda de proa.

![NACA 2412 a M = 0,85: zona supersónica y onda de choque en el extradós](docs/img/captura-euler.png)

*Régimen transónico: la zona amarilla es supersónica y la caída brusca de Cp marca la onda de choque.*

## Documentación

| Página | Contenido |
|---|---|
| [1. Modelos matemáticos y numéricos](docs/01-modelo.md) | Ecuaciones, generación de malla, discretización, condiciones de contorno |
| [2. Guía de uso](docs/02-uso.md) | Controles, visualizaciones, herramientas de análisis y actividades docentes |
| [3. Casos de validación](docs/03-validacion.md) | Comparación con la bibliografía, convergencia de malla, gráficas |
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

## Advertencia

Es una herramienta **didáctica**. El flujo es bidimensional y laminar, sin modelo de turbulencia, y con mallas gruesas la viscosidad numérica no es despreciable. Los coeficientes que ofrece son orientativos y no deben usarse como datos de diseño.

## Autoría

<img src="docs/img/logo-eupt.png" alt="Escuela Universitaria Politécnica de Teruel" height="52"> &nbsp;&nbsp; <img src="docs/img/logo-dctmf.png" alt="Departamento de Ciencia y Tecnología de Materiales y Fluidos" height="52">

A. Navas Montilla · P. Vallés Oliván

Departamento de Ciencia y Tecnología de Materiales y Fluidos · Escuela Universitaria Politécnica de Teruel · Universidad de Zaragoza

## Uso de IA generativa

El código, los casos de validación y esta documentación se desarrollaron con asistencia de Claude (Anthropic). Los autores revisaron el resultado y asumen la responsabilidad sobre su contenido.
