@echo off
echo Setting up E-Commerce Platform...
echo.

echo 1. Creating environment files...
copy server\.env.example server\.env >nul 2>&1
copy client\.env.example client\.env >nul 2>&1
echo Environment files created.
echo.

echo 2. Installing root dependencies...
call npm install
echo.

echo 3. Installing server dependencies...
cd server
call npm install
echo.

echo 4. Installing client dependencies...
cd ..\client
call npm install
echo.

echo 5. Setting up database...
cd ..\server
call npm run db:setup
echo.

echo 6. Seeding database with sample data...
call npm run seed
cd ..
echo.

echo Setup complete!
echo.
echo To start the development servers, run:
echo   npm run dev
echo.
echo Demo credentials:
echo   Admin: admin@shop.test / Admin123!
echo   User: user@shop.test / User123!
echo.
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:5000
echo.
pause
