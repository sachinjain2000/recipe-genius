CREATE TABLE `journal_entries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255),
	`content` text NOT NULL,
	`sentiment` varchar(50),
	`sentimentScore` varchar(20),
	`emotions` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `journal_entries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `mood_analytics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`date` timestamp NOT NULL,
	`averageSentiment` varchar(50),
	`dominantEmotion` varchar(50),
	`entryCount` int DEFAULT 0,
	`insights` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `mood_analytics_id` PRIMARY KEY(`id`)
);
