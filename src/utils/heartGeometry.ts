import * as THREE from 'three';

export function createHeartShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const x = 0, y = 0;

  // Elegant symmetrical heart curves
  shape.moveTo(x, y + 0.35);
  shape.bezierCurveTo(x, y + 0.35, x - 0.25, y + 0.75, x - 0.55, y + 0.75);
  shape.bezierCurveTo(x - 0.95, y + 0.75, x - 0.95, y + 0.25, x - 0.95, y + 0.25);
  shape.bezierCurveTo(x - 0.95, y - 0.15, x - 0.65, y - 0.55, x, y - 0.95);
  shape.bezierCurveTo(x + 0.65, y - 0.55, x + 0.95, y - 0.15, x + 0.95, y + 0.25);
  shape.bezierCurveTo(x + 0.95, y + 0.25, x + 0.95, y + 0.75, x + 0.55, y + 0.75);
  shape.bezierCurveTo(x + 0.25, y + 0.75, x, y + 0.35, x, y + 0.35);

  return shape;
}

export const heartExtrudeSettings: THREE.ExtrudeGeometryOptions = {
  depth: 0.35,
  bevelEnabled: true,
  bevelSegments: 16,
  steps: 2,
  bevelSize: 0.15,
  bevelThickness: 0.15,
  curveSegments: 32
};
