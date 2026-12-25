// WebAssembly argon2, used instead of the native "argon2" package because its
// prebuilt Linux binary needs glibc >= 2.34, which the production host lacks.
// Parameters match the "argon2" package defaults, so hashes are interchangeable.
const { randomBytes } = require("crypto");
const { argon2id, argon2Verify } = require("hash-wasm");

const hash = (password) =>
  argon2id({
    password,
    salt: randomBytes(16),
    iterations: 3,
    memorySize: 65536, // KiB
    parallelism: 4,
    hashLength: 32,
    outputType: "encoded",
  });

const verify = (hashed, password) => argon2Verify({ hash: hashed, password });

module.exports = { hash, verify };
