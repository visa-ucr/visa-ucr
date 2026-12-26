import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Bake the sunlight into vertex colors so the static architecture takes one draw.
export function architecture() {
  const pieces: T.BufferGeometry[] = [];
  const tower = new T.Matrix4().makeRotationY(-0.52);

  function paint(
    shape: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    colors: string[],
    transform?: T.Matrix4,
  ) {
    const geo = shape.index ? shape.toNonIndexed() : shape;
    geo.translate(x, y, z);
    if (transform) geo.applyMatrix4(transform);
    const normal = geo.getAttribute("normal");
    const tint = new T.BufferAttribute(new Float32Array(normal.count * 3), 3);
    const [front, side = front, top = front, bottom = side] = colors.map(
      (c) => new T.Color(c),
    );
    for (let i = 0; i < normal.count; i++) {
      const ny = normal.getY(i);
      const shade =
        ny > 0.5
          ? top
          : ny < -0.25
            ? bottom
            : normal.getX(i) > 0.2
              ? side
              : front;
      tint.setXYZ(i, shade.r, shade.g, shade.b);
    }
    geo.setAttribute("color", tint);
    pieces.push(geo);
  }
  function block(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    colors: string[],
    matrix?: T.Matrix4,
  ) {
    paint(new T.BoxGeometry(w, h, d), x, y, z, colors, matrix);
  }

  const concrete = ["#ffe0a1", "#ae7268", "#fff4cb", "#704456"];
  const trim = ["#fff2bc", "#da9168", "#ffedb7", "#754656"];
  const shade = ["#854554", "#48364a"];
  block(0, 1, 0, 9, 2, 9, concrete, tower);
  for (let i = 0; i < 4; i++)
    block(0, 0.15 + i * 0.22, 0, 15 - i * 0.9, 0.3, 15 - i * 0.9, [
      "#dd8560",
      "#965968",
      "#ffd084",
    ]);
  block(0, 27, 0, 7.2, 53, 7.2, shade, tower);
  block(0, 59, 0, 6.9, 11.5, 6.9, ["#473341", "#29283e"], tower);
  for (const angle of [0, Math.PI / 2, -Math.PI / 2]) {
    const face = tower.clone().multiply(new T.Matrix4().makeRotationY(angle));
    for (let i = 0; i <= 78; i++) {
      block(0, 1.3 + i * 0.66, 3.86, 7.8, 0.32, 0.6, concrete, face);
    }
    for (let i = -6; i <= 6; i++) {
      block(i * 0.55, 27, 3.8, 0.21, 52, 0.38, concrete, face);
    }
    for (let i = -4; i <= 4; i++)
      block(i * 0.77, 59, 3.75, 0.1, 12, 0.15, ["#bd7954", "#704754"], face);
    for (let i = 0; i < 8; i++)
      block(
        0,
        53.5 + i * 1.52,
        3.8,
        7.6,
        0.12,
        0.14,
        ["#b67755", "#72505a"],
        face,
      );
    for (const s of [-1, 1]) {
      block(s * 3.82, 33, 3.86, 0.78, 65, 0.84, concrete, face);
      block(s * 1.87, 33, 4.14, 0.42, 65, 0.65, trim, face);
      block(s * 3.95, 33, 4.22, 0.19, 65, 0.18, trim, face);
    }
    block(0, 47, 4.29, 3.5, 3.7, 0.5, concrete, face);
    block(0, 47, 4.6, 3.32, 3.55, 0.2, ["#fff7cf"], face);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const dial = face
        .clone()
        .multiply(new T.Matrix4().makeTranslation(0, 47, 4.75))
        .multiply(new T.Matrix4().makeRotationZ(a));
      block(0, 1.31, 0, 0.18, 0.39, 0.1, ["#422f41"], dial);
      if (i === 2 || i === 10)
        block(
          0,
          0.5,
          0.02,
          0.21,
          i === 2 ? 1.48 : 1.12,
          0.14,
          ["#382838"],
          dial,
        );
    }
  }
  block(0, 65, 0, 9.5, 0.52, 9.5, concrete, tower);
  block(0, 65.36, 0, 9.8, 0.22, 9.8, trim, tower);
  block(0, 64.46, 0, 8.7, 0.55, 8.7, shade, tower);

  // Rivera Library's flared piers and scalloped canopy, along the mall.
  const arch = new T.Shape();
  arch.moveTo(-6, 0);
  arch.lineTo(-5.48, 0);
  arch.bezierCurveTo(-5.25, 5.3, -3.7, 7.1, 0, 7.1);
  arch.bezierCurveTo(3.7, 7.1, 5.25, 5.3, 5.48, 0);
  arch.lineTo(6, 0);
  arch.lineTo(6, 7.65);
  arch.quadraticCurveTo(0, 9.8, -6, 7.65);
  arch.closePath();
  const canopy = new T.Shape();
  canopy.moveTo(-6, 8.6);
  canopy.quadraticCurveTo(0, 10.6, 6, 8.6);
  canopy.lineTo(6, 8.94);
  canopy.quadraticCurveTo(0, 10.95, -6, 8.94);
  canopy.closePath();
  const arcade = new T.Matrix4().makeRotationY(-Math.PI / 2);
  for (let z = -8; z < 100; z += 12) {
    for (const x of [14, 23]) {
      paint(
        new T.ExtrudeGeometry(arch, { depth: 1.05, bevelEnabled: false }),
        z,
        0,
        -x,
        x === 14 ? trim : ["#c57558", "#95515a", "#e79255", "#62374a"],
        arcade,
      );
    }
    paint(
      new T.ExtrudeGeometry(canopy, { depth: 13, bevelEnabled: false }),
      z,
      0,
      -24,
      ["#ffc260", "#f19645", "#fff4c4", "#76374a"],
      arcade,
    );
    block(18, 8.1, z, 10, 0.96, 12, [
      "#b86850",
      "#995055",
      "#ffcb7a",
      "#633449",
    ]);
  }
  block(25, 5, 38, 2, 10, 106, shade);
  for (let z = -10; z < 100; z += 2)
    block(23.9, 5, z, 0.3, 9, 0.42, ["#cf7c55"]);
  for (let i = 0; i < 4; i++) {
    const z = 12 + i * 17;
    block(-8, 3, z, 0.12, 6, 0.12, ["#363243"]);
    block(-8, 5.9, z, 0.9, 0.13, 0.9, ["#363243"]);
    paint(new T.CylinderGeometry(0.47, 0.32, 0.54, 8), -8, 6.25, z, [
      "#ffefb4",
    ]);
    block(-8, 6.54, z, 1, 0.08, 1, ["#46344a"]);
  }
  const geometry = mergeGeometries(pieces);
  pieces.forEach((g) => g.dispose());
  return new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
  );
}
