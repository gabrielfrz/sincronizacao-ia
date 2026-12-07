@echo off
cd /d "%~dp0"
where java >nul 2>nul || (echo Java 21 nao encontrado. Instale o Java e tente novamente.& pause & exit /b 1)
where javac >nul 2>nul || (echo Compilador javac nao encontrado. Instale o JDK 21.& pause & exit /b 1)
javac LiveBenchmark.java || (echo Falha ao compilar o benchmark.& pause & exit /b 1)
where py >nul 2>nul
if %errorlevel% equ 0 (
  py -3 server.py 8765
) else (
  python server.py 8765
)
pause
