Тема: база данных SQLite и CRUD для студентов

Автор: Мугтабаров Артур

Описание:
    Лабораторная работа №7. Теперь чистый бэкенд.
    Сделано по варианту 3 ("Студенты").
    Сервер на Node.js + Express, база данных — SQLite (через better-sqlite3).

    Что умеет:
    - Создаёт таблицу students при старте (если её нет).
    - GET /api/students — вернуть всех студентов с сортировкой по gpa DESC.
    - GET /api/students?q=Ivan — поиск по части имени (LIKE '%Ivan%').
    - POST /api/students — создать студента (валидация: full_name не пустой, gpa в [0, 5]).
    - PUT /api/students/:id — обновить студента.
    - DELETE /api/students/:id — удалить студента.

    Коды ответов:
    - 200 — успех (GET, PUT).
    - 201 — создано (POST).
    - 204 — удалено (DELETE).
    - 400 — неверные данные (пустое имя, gpa вне диапазона).
    - 404 — студент не найден (неверный id).

Как запустить:
    1. Загрузить проект, установить зависимости: npm install
    2. Заполнить базу тестовыми данными: npm run seed
       (если база уже есть — скрипт пропустится)
    3. Запустить сервер: npm start
       (или npm run dev — с авто-перезагрузкой)
    4. Открыть в браузере или REST-клиенте http://localhost:3000
       Подсказка с адресами отобразится в терминале.

    Проверка адресов:
        http://localhost:3000/api/students
        http://localhost:3000/api/students?q=Ivan
        http://localhost:3000/api/students/1

    Проверка POST/PUT/DELETE — через файл requests.http (VS Code + REST Client)
    или curl. Пример:
        curl -X POST http://localhost:3000/api/students ^
             -H "Content-Type: application/json" ^
             -d "{\"full_name\":\"Oleg Ivanov\",\"group\":\"IS-24\",\"gpa\":4.1}"

Файлы
    Сервер
        - "server.js"     - точка входа, Express-маршруты.
        - "db.js"         - подключение к SQLite и создание таблицы students.
        - "students.js"   - CRUD-функции и валидация (без Express внутри).
        - "seed.js"       - скрипт для заполнения базы тестовыми студентами.

    Фронт 
        - "public/index.html" - мини-страница: список студентов, поиск, форма добавления.
                                Открывается на http://localhost:3000

    Проверка
        - "requests.http" - коллекция запросов для REST Client (VS Code).

    Прочее
        - "package.json"  - зависимости и npm-скрипты.
        - ".gitignore"    - игнорирует node_modules и файлы базы.
        - "README.md"     - описание проекта.
