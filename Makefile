run:
	docker-compose up -d

stop:
	docker-compose down

server-logs:
	docker-compose logs -f server

web-logs:
	docker-compose logs -f web

strapi-logs:
	docker-compose logs -f strapi

format:
	cd chatbot && poetry run black .
	cd chatbot && poetry run isort .

