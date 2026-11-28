#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Nen Brawl at http://localhost:8080/Nen-Brawl.html"
python3 -m http.server 8080 --bind 127.0.0.1
