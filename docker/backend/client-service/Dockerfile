FROM php:8.3-fpm

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y \
    git unzip zip curl libzip-dev libonig-dev \
    && docker-php-ext-install pdo_mysql zip sockets

COPY --from=composer:2.6 /usr/bin/composer /usr/bin/composer

COPY ./composer.json ./composer.lock ./

RUN composer install --no-scripts --no-dev --optimize-autoloader

COPY ./ ./

RUN composer dump-autoload --optimize

EXPOSE 9000
CMD ["php-fpm"]
