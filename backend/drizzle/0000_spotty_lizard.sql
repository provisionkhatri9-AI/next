CREATE TABLE "news" (
	"id" serial PRIMARY KEY NOT NULL,
	"image" varchar(200) NOT NULL,
	"heading" varchar(100) NOT NULL,
	"detail" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(30) NOT NULL,
	"address" varchar(30) NOT NULL,
	"email" varchar(30) NOT NULL,
	"password" varchar(30) NOT NULL
);
