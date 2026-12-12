# Recursos para Reino de Dragones 3D

Catálogo de recursos para futuras mejoras. Antes de incorporar un archivo al juego, comprobar su formato, tamaño, licencia concreta y compatibilidad con Three.js/glTF.

## Modelos 3D y personajes

- **Kenney** — https://kenney.nl/assets  
  Modelos y paquetes para escenarios, edificios, vegetación, interfaz y audio. Muchos recursos se publican bajo CC0; revisar la licencia del paquete concreto.

- **Quaternius** — https://quaternius.com/  
  Personajes humanoides, animaciones, monstruos, naturaleza, edificios y conjuntos de vestuario fantástico. Revisar la licencia de cada paquete: muchos son CC0, pero no todos usan necesariamente la misma licencia.

## Escenarios, texturas e iluminación

- **Poly Haven** — https://polyhaven.com/  
  Texturas PBR, materiales, modelos y HDRI para iluminación ambiental. Recursos publicados bajo CC0.

- **ambientCG** — https://ambientcg.com/  
  Materiales PBR, texturas y HDRI CC0; útiles para piedra, madera, metal, tierra y superficies de las ciudades.

## Reglas de integración

1. Priorizar archivos glTF/GLB optimizados para web.
2. Mantener los modelos ligeros para que el juego funcione en teléfonos.
3. Para personajes animados, usar un esqueleto compatible y unir casco, peto, pantalones y botas a sus huesos correspondientes.
4. No incorporar recursos sin comprobar su licencia individual.
5. Registrar aquí el nombre del recurso, su URL de origen, licencia y ubicación dentro del proyecto.

## Próximos recursos a integrar

- Conjuntos de armadura modular compatibles con el esqueleto del personaje.
- Variantes de monstruos y jefes para las cinco regiones.
- Casas, murallas, portales, árboles, rocas y decoración de las ciudades.
- Texturas PBR para piedra, madera, cuero y metal.
- Efectos ambientales y sonidos con licencia compatible.


## Integración en la versión 2.8

- Se añadieron mapas de textura procedurales para hierba, camino, piedra, muros, madera y tejados. Se generan dentro del juego para evitar descargas grandes y reducir dependencias externas.
- Se añadieron elementos de muralla, árboles de borde y faroles al recorrido de la aldea.
- Se redujo el volumen de las botas y se añadió seguimiento de huesos humanoides para las piezas de armadura cuando el modelo de personaje expone nombres de huesos compatibles.
- Los paquetes externos del catálogo siguen pendientes de importación como modelos GLB individuales; antes de incorporarlos hay que comprobar tamaño, licencia y compatibilidad con el móvil.
