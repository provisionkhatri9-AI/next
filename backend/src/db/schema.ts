
import { pgTable, serial,varchar, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users",{
    id: serial("id").primaryKey(),
    username: varchar("username",{length:30}).notNull(),
    address : varchar("address",{length:30}).notNull(),
    email: varchar("email",{length:30}).notNull(),
    password: varchar("password",{length:30}).notNull(),
    

})


export const news = pgTable("news",{
    id : serial("id").primaryKey(),
    date : timestamp("date").defaultNow(),
    image : varchar("image",{length:200}).notNull(),
    heading: varchar("heading",{length:100}).notNull(),
    detail: text("detail").notNull(),
    
})