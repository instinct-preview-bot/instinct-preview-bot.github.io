# Draco decoder: modified at runtime (memory limit)

Component: Draco 3D Data Compression decoder (Google, https://github.com/google/draco), as shipped in three.js `examples/jsm/libs/draco/gltf/`.
Licence: Apache License 2.0 (https://www.apache.org/licenses/LICENSE-2.0, https://github.com/google/draco/blob/master/LICENSE).

Files shipped unchanged (bytes identical to the three.js copy, sha256 pinned in `src/core/spline93/dracoNative136.js`):
- `draco_decoder.wasm`  a680d927bed9cb864ddbd63521868891af2bfbe755092761b4837487618df8ac
- `draco_wasm_wrapper.js`  8bb2952d2ba7d67e1414f8df819410cb0434a666be53f671fff75f68843d76f6
- `draco_decoder.js` (wasm2js build, no longer loaded by the 136 import worker)  8625489da79a805f4f2a7d511c3e52d8b4085608a9d2a4d5f4f9de5db0aea04f

Modification: at load time the 136 import worker derives, in memory, a modified copy of `draco_decoder.wasm` in which the defined memory maximum is changed from 32768 pages to 1024 pages (64 MiB; initial 256 pages unchanged). Only the WebAssembly memory section is rewritten; all other sections are copied byte-for-byte. The derived module has sha256 c0da11b2f4f4c8c1135c9149279ebf59d6a3b1a3b93e2cfb4be3a0e78240cafc (192419 bytes). It is not written to disk or distributed as a separate file by the build. Code: `src/core/spline93/capWasm136.js`.

This is a modified version of the Draco decoder and is not the original Google distribution. Licence terms stay those of Apache License 2.0; the licence text must travel with any redistribution of the decoder files. Whether the in-memory derivation creates further obligations beyond this notice has not been determined by a legal review.
