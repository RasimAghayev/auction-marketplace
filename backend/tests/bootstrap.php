<?php

// Set testing environment variables BEFORE bootstrapping Laravel
$_ENV['APP_ENV'] = 'testing';
$_ENV['DB_CONNECTION'] = 'mongodb_testing';
$_ENV['MONGODB_URI_TESTING'] = getenv('MONGODB_URI_TESTING') ?: 'mongodb://mongodb-test:27017';
$_ENV['MONGODB_DATABASE_TESTING'] = 'auction_marketplace_testing';
$_ENV['MONGODB_USERNAME_TESTING'] = getenv('MONGODB_USERNAME_TESTING') ?: '';
$_ENV['MONGODB_PASSWORD_TESTING'] = getenv('MONGODB_PASSWORD_TESTING') ?: '';
$_ENV['MONGODB_AUTH_SOURCE_TESTING'] = getenv('MONGODB_AUTH_SOURCE_TESTING') ?: '';
$_ENV['MONGODB_REPLICA_SET_TESTING'] = '';
$_ENV['CACHE_DRIVER'] = 'array';
$_ENV['MAIL_MAILER'] = 'array';
$_ENV['QUEUE_CONNECTION'] = 'sync';
$_ENV['SESSION_DRIVER'] = 'array';
$_ENV['BCRYPT_ROUNDS'] = '4';
$_ENV['TELESCOPE_ENABLED'] = 'false';

putenv('APP_ENV=testing');
putenv('DB_CONNECTION=mongodb_testing');
putenv('MONGODB_URI_TESTING=' . $_ENV['MONGODB_URI_TESTING']);
putenv('MONGODB_DATABASE_TESTING=auction_marketplace_testing');
putenv('MONGODB_USERNAME_TESTING=' . $_ENV['MONGODB_USERNAME_TESTING']);
putenv('MONGODB_PASSWORD_TESTING=' . $_ENV['MONGODB_PASSWORD_TESTING']);
putenv('MONGODB_AUTH_SOURCE_TESTING=' . $_ENV['MONGODB_AUTH_SOURCE_TESTING']);
putenv('MONGODB_REPLICA_SET_TESTING=');
putenv('CACHE_DRIVER=array');
putenv('MAIL_MAILER=array');
putenv('QUEUE_CONNECTION=sync');
putenv('SESSION_DRIVER=array');
putenv('BCRYPT_ROUNDS=4');
putenv('TELESCOPE_ENABLED=false');

// Bootstrap Laravel for testing
$app = require __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();