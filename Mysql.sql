create Database todo_db;

use todo_db;

create table users(
id int auto_increment primary key,
name varchar(100) not null,
email varchar(100) unique not null,
password varchar(255) not null,
role enum('user','admin') default 'user',
created_at timestamp default current_timestamp
);

create table todos(
id int auto_increment primary key,
user_id int not null,
title varchar(255) not null,
description text,
status enum('pending','completed') default 'pending',
category varchar(50),
due_date date,
created_at timestamp default current_timestamp,
foreign key(user_id) references users(id) on delete cascade
);
