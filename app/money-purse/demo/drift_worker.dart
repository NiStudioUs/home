import 'package:drift/wasm.dart';

// Rebuild after upgrading drift:
// dart compile js -O4 web/drift_worker.dart -o web/drift_worker.js
void main() => WasmDatabase.workerMainForOpen();
