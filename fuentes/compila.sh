#!/bin/sh
# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# compila nucleo.c a WebAssembly y lo mete en ../aerodidactica.html (constante NUCLEO). Necesita clang con wasm-ld y python3
set -e
cd "$(dirname "$0")"
clang --target=wasm32 -O3 -ffast-math -msimd128 -mbulk-memory -fno-builtin -nostdlib -Wl,--no-entry -Wl,--export-memory -Wl,-z,stack-size=131072 nucleo.c -o nucleo.wasm
python3 mete.py
