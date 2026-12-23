# Запуск лабораторной 1

Docker Desktop: откройте терминал в этой папке.

```sh
docker build -t variant11-lab1 .
docker run --rm --name variant11-lab1 -p 127.0.0.1:5173:5173 variant11-lab1
```

Откройте http://localhost:5173. Остановка: Ctrl+C. Для лабораторных 2 и 3 нужен доступ к DummyJSON.

VS Code: установите расширение Dev Containers, откройте именно папку lab1, выполните Dev Containers: Reopen in Container. В терминале контейнера выполните `npm run dev`. Зависимости устанавливаются внутри Docker.

Проверка: `docker run --rm variant11-lab1 npm run build`.
