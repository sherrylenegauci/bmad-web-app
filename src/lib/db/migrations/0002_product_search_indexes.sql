CREATE INDEX IF NOT EXISTS "idx_coffee_products_origin" ON "coffee_products" USING btree ("origin");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_coffee_products_roast_profile" ON "coffee_products" USING btree ("roast_profile");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_vinyl_records_genre" ON "vinyl_records" USING btree ("genre");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_vinyl_records_artist" ON "vinyl_records" USING btree ("artist");
