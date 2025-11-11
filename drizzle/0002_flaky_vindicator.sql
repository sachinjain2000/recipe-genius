CREATE TABLE `recipe_generations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`prompt` text NOT NULL,
	`inputIngredients` json,
	`dietaryRestrictions` json,
	`cuisinePreference` varchar(100),
	`generatedRecipeId` int,
	`generationTime` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `recipe_generations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `recipes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`ingredients` json NOT NULL,
	`instructions` json NOT NULL,
	`cookingTime` int,
	`servings` int DEFAULT 4,
	`difficulty` enum('easy','medium','hard') DEFAULT 'medium',
	`cuisine` varchar(100),
	`dietaryTags` json,
	`rating` float DEFAULT 0,
	`isFavorite` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `recipes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_ingredients` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`ingredientName` varchar(255) NOT NULL,
	`quantity` varchar(50),
	`unit` varchar(50),
	`category` varchar(100),
	`addedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_ingredients_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
DROP TABLE `journal_entries`;--> statement-breakpoint
DROP TABLE `mood_analytics`;