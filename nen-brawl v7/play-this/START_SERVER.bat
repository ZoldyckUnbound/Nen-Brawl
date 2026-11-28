@echo off
echo Starting Nen Brawl local server...
echo Open http://localhost:8080/Nen-Brawl.html in your browser
echo Press Ctrl+C to stop
python -m http.server 8080 --bind 127.0.0.1
pause
