const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Базовая маршрутизация
app.get('/', (req, res) => {
    res.json({
        message: 'Backend API is running',
        timestamp: new Date().toISOString()
    });
});

// Опция A: Эндпоинт версии (рекомендуется)
app.get('/version', (req, res) => {
    res.json({
        version: '1.1',
        updatedAt: '2026-01-18',
        description: 'Practice Task 12 Update',
        environment: process.env.NODE_ENV || 'development'
    });
});

// Опция B: Проверка здоровья (дополнительно)
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Эндпоинт для тестирования
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        data: {
            id: 1,
            name: 'Test Object',
            value: 'Practice Task 12'
        }
    });
});

// Обработка 404
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: req.path
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});