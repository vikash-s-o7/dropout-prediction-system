@echo off
echo =========================================================
echo  Building Combined Student Dropout Prediction Web App
echo =========================================================

echo [1/3] Building React Frontend...
cd frontend
call npm run build
if %errorlevel% neq 0 (
    echo Frontend build failed!
    pause
    exit /b %errorlevel%
)
cd ..

echo [2/3] Embedding Frontend static files into Spring Boot Backend...
if not exist "backend\src\main\resources\static" mkdir "backend\src\main\resources\static"
xcopy /E /Y /I "frontend\dist\*" "backend\src\main\resources\static\"

echo [3/3] Packaging Unified Executable Spring Boot JAR...
cd backend
call mvnw.cmd clean package -DskipTests
if %errorlevel% neq 0 (
    echo Backend build failed!
    pause
    exit /b %errorlevel%
)
cd ..

echo.
echo =========================================================
echo SUCCESS! Single Combined Executable JAR created at:
echo backend\target\predictionsystem-0.0.1-SNAPSHOT.jar
echo =========================================================
pause
