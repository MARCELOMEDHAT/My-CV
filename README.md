# assets/models/

Place optional 3D assets here (.glb / .gltf / .fbx).

The hero neural-network visual is generated procedurally with Three.js
(see the bottom of `js/script.js`), so no model file is required for the
site to work. If you want to swap the procedural neural sphere for your
own 3D model, load it here with `THREE.GLTFLoader` and attach it to the
existing `group` object — the mouse-parallax and scroll animations will
apply to it automatically.
