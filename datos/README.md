# Datos de validación

Un fichero JSON por caso. Cada uno contiene la configuración, los coeficientes, la historia temporal (`hist`) y las distribuciones en la pared (`x`, `th`, `cp`, `cf`).

Las gráficas de la documentación se generan con `plot.py`, situado en la raíz del repositorio, ejecutándolo desde una carpeta que contenga `res/` con estos ficheros.

| Fichero | Geometría | Malla | Re | M | Cd | Cl |
|---|---|---|---|---|---|---|
| `cyl_eu_M038_m0.json` | cyl | 64x33 |  | 0.38 | 0.1411 | 0.0000 |
| `cyl_eu_M038_m1.json` | cyl | 128x51 |  | 0.38 | 0.0370 | 0.0000 |
| `cyl_eu_M2_m0.json` | cyl | 64x33 |  | 2 | 1.4526 | 0.0000 |
| `cyl_eu_M2_m1.json` | cyl | 128x51 |  | 2 | 1.4498 | 0.0000 |
| `cyl_eu_M2_m2.json` | cyl | 192x68 |  | 2 | 1.4481 | 0.0000 |
| `cyl_eu_M3_m1.json` | cyl | 128x51 |  | 3 | 1.3405 | 0.0000 |
| `cyl_ns_Re100_m0.json` | cyl | 64x30 | 100 |  | 1.3148 | 0.0007 |
| `cyl_ns_Re100_m1.json` | cyl | 128x46 | 100 |  | 1.3303 | -0.0056 |
| `cyl_ns_Re100_m2.json` | cyl | 192x62 | 100 |  | 1.3412 | -0.0154 |
| `cyl_ns_Re20_m0.json` | cyl | 64x30 | 20 |  | 2.0943 | 0.0000 |
| `cyl_ns_Re20_m1.json` | cyl | 128x46 | 20 |  | 2.0763 | 0.0000 |
| `cyl_ns_Re20_m2.json` | cyl | 192x62 | 20 |  | 2.0891 | 0.0001 |
| `cyl_ns_Re40_m0.json` | cyl | 64x30 | 40 |  | 1.5795 | 0.0000 |
| `cyl_ns_Re40_m1.json` | cyl | 128x46 | 40 |  | 1.5545 | -0.0001 |
| `cyl_ns_Re40_m2.json` | cyl | 192x62 | 40 |  | 1.5617 | -0.0002 |
| `cyl_slip_Re100.json` | cyl | 128x46 | 100 |  | 0.4471 | 0.0000 |
| `cyl_slip_Re200.json` | cyl | 128x46 | 200 |  | 0.2663 | 0.0000 |
| `cyl_slip_Re200_m0.json` | cyl | 64x30 | 200 |  | 0.3147 | 0.0000 |
| `cyl_slip_Re200_m2.json` | cyl | 192x62 | 200 |  | 0.2519 | 0.0000 |
| `cyl_slip_Re40.json` | cyl | 128x46 | 40 |  | 0.8629 | 0.0000 |
| `cyl_slip_Re500.json` | cyl | 128x46 | 500 |  | 0.1443 | 0.0000 |
| `naca_eu_M05_m0.json` | naca | 64x33 |  | 0.5 | 0.0109 | 0.2658 |
| `naca_eu_M05_m1.json` | naca | 128x51 |  | 0.5 | 0.0031 | 0.2743 |
| `naca_eu_M08_m0.json` | naca | 64x33 |  | 0.8 | 0.0282 | 0.3521 |
| `naca_eu_M08_m1.json` | naca | 128x51 |  | 0.8 | 0.0240 | 0.3507 |
| `naca_ns_a10_m0.json` | naca | 64x30 | 1000 |  | 0.1712 | 0.3963 |
| `naca_ns_a10_m1.json` | naca | 128x46 | 1000 |  | 0.1642 | 0.3913 |
| `naca_ns_a10_m2.json` | naca | 192x62 | 1000 |  | 0.1641 | 0.3984 |
| `plate_Re2000_m0.json` | plate | 64x30 | 2000 |  | 0.0726 | 0.0000 |
| `plate_Re2000_m1.json` | plate | 128x46 | 2000 |  | 0.0709 | 0.0000 |
| `plate_Re2000_m2.json` | plate | 192x62 | 2000 |  | 0.0704 | 0.0000 |
| `tr_m0.json` | naca | 64x33 |  | 0.8 | 0.0282 | 0.3521 |
| `tr_m1.json` | naca | 96x42 |  | 0.8 | 0.0252 | 0.3525 |
| `tr_m2.json` | naca | 128x51 |  | 0.8 | 0.0240 | 0.3509 |
| `tr_m3.json` | naca | 160x59 |  | 0.8 | 0.0234 | 0.3488 |
| `tr_m4.json` | naca | 192x68 |  | 0.8 | 0.0231 | 0.3452 |
