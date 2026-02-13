#!/bin/bash

echo "🛢️ Testing Oil Data Pipeline"
echo "================================"

echo "1. Starting backend server..."
cd backend && bun run index.ts &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

sleep 3

echo "2. Testing backend health..."
curl -s http://localhost:3001/health || echo "❌ Backend not responding"

echo ""
echo "3. Testing oil data endpoint..."
curl -s http://localhost:3001/api/oil-data | head -c 200 || echo "❌ Oil data endpoint not responding"

echo ""
echo "4. Starting frontend server..."
cd ../src && bun run dev &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

sleep 3

echo ""
echo "✅ Testing complete!"
echo "Backend running at: http://localhost:3001"
echo "Frontend running at: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"

trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT

wait