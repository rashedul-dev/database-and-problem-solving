# **Database Interview Questions \- আমার উত্তরগুলো**

## **1\. What is a relational database, and how is data organized in systems like PostgreSQL?**

মূলত relational database এ data টা table আকারে থাকে যেখানে row আর column থাকে \- অনেকটা Excel sheet এর মত কিন্তু আরো powerful। PostgreSQL এ প্রতিটা table একটা entity represent করে (যেমন users, products, orders) আর row গুলো হলো individual records আর column গুলো হলো attributes।

সবচেয়ে মজার ব্যাপার হলো এই table গুলো foreign key ব্যবহার করে একে অপরের সাথে connect থাকে। ধরি আমার একটা users table আছে আর একটা orders table আছে, তাহলে আমি এদের link করে রাখতে পারি যাতে প্রতিটা order জানে কোন user সেটা place করেছে। PostgreSQL টা দারুণ কারণ এটা ACID properties maintain করে \- মানে আমার data সবসময় consistent আর reliable থাকবে এমনকি যখন multiple operations একসাথে হবে।

## **2\. What is a non-relational (NoSQL) database, and in what kind of applications is MongoDB a better choice?**

NoSQL database যেমন MongoDB traditional table structure use করে না। বরং MongoDB data store করে JSON এর মত documents আকারে (যাকে বলে BSON)। প্রতিটা document আলাদা structure এর হতে পারে, যেটা অনেক flexibility দেয়।

MongoDB সত্যিই ভালো কাজ করে যখন আমার app কে horizontally scale করতে হবে, unstructured data handle করতে হবে, অথবা যখন আমার data structure প্রায়ই change হয়। আমি MongoDB choose করবো এরকম জিনিসের জন্য \- social media feeds, real-time analytics, content management systems, অথবা IoT applications যেখানে data বিভিন্ন format এ আসে আর complex joins ছাড়াই fast reads/writes দরকার।

## **3\. List the main differences between PostgreSQL and MongoDB in terms of data structure, relationships, and consistency.**

**Data Structure:**

* PostgreSQL structured tables use করে যেখানে আগে থেকেই schema define করা থাকে  
* MongoDB flexible JSON-like documents use করে

**Relationships:**

* PostgreSQL এ relationship handle করা natural \- foreign keys আর joins দিয়ে  
* MongoDB তে সাধারণত related data embed করা হয় অথবা manual references use করা হয় (যা database enforce করে না)

**Consistency:**

* PostgreSQL strong consistency guarantee করে ACID compliance দিয়ে  
* MongoDB availability আর partition tolerance কে priority দেয় (default এ eventually consistent, যদিও এখন transactions support করে)

**Query Language:**

* PostgreSQL SQL use করে (structured আর complex queries এর জন্য powerful)  
* MongoDB নিজস্ব query syntax use করে যা JavaScript objects এর উপর based

**Scalability:**

* PostgreSQL vertically scale করে (better hardware দরকার)  
* MongoDB horizontally scale করে (আরো servers add করা যায়)

## **4\. How does Prisma manage relationships such as one-to-one, one-to-many, or many-to-many in a PostgreSQL database?**

Prisma relationships handle করা অনেক সহজ করে দিয়েছে। Schema file এ আমি special field types দিয়ে relationships define করি:

**One-to-One:** একটা unique foreign key use করতে হয়। যেমন একজন User এর একটা Profile থাকবে।

`model User {`

  `id      Int     @id @default(autoincrement())`

  `profile Profile?`

`}`

`model Profile {`

  `id     Int  @id @default(autoincrement())`

  `userId Int  @unique`

  `user   User @relation(fields: [userId], references: [id])`

`}`

**One-to-Many:** একদিকে array থাকে, অন্যদিকে single reference। যেমন একজন User এর অনেকগুলো Posts থাকতে পারে।

**Many-to-Many:** Prisma automatically একটা implicit join table তৈরি করে দেয়, অথবা আমি explicitly define করতে পারি।

সবচেয়ে ভালো ব্যাপার হলো Prisma type-safe queries generate করে, তাই আমি খুব সহজেই related data include করতে পারি শুধু `.include()` দিয়ে।

## **5\. How does Mongoose handle relationships between MongoDB collections? Explain using references or embedding.**

Mongoose আমাকে দুইটা main approach দেয়:

**References (Population):** আমি আরেকটা document এর ObjectId store করি আর `.populate()` use করে পরে related data fetch করি। এটা foreign keys এর মত কিন্তু database এটা enforce করে না।

`const userSchema = new Schema({`

  `name: String,`

  `posts: [{ type: Schema.Types.ObjectId, ref: 'Post' }]`

`});`

// পরে

`User.findById(id).populate('posts');`

**Embedding:** আমি পুরো related document টাই parent এর ভিতরে nest করে রাখি। যখন data সবসময় একসাথে access করা হয় তখন এটা ভালো।

`const userSchema = new Schema({`

  `name: String,`

  `address: {`

    `street: String,`

    `city: String`

  `}`

`});`

আমি সাধারণত embedding prefer করি one-to-one বা one-to-few relationships এর জন্য, আর references use করি one-to-many বা many-to-many situations এর জন্য।

## **6\. In what type of real-world project would you choose Prisma over Mongoose? Justify your choice.**

আমি Prisma choose করবো যখন:

**আমার Project এ strict data consistency দরকার** \- যেমন একটা e-commerce platform যেখানে payments, inventory, আর orders handle করতে হবে। এখানে data inconsistencies afford করা যায় না। Prisma with PostgreSQL ACID transactions ensure করে।

**Complex queries আর relationships** \- যদি আমি এমন কিছু build করি যেমন project management tool যেখানে tasks, users, comments, আর projects সব complex ভাবে interconnect করা, Prisma এর relation handling আর SQL এর power অনেক better।

**TypeScript projects** \- Prisma এর auto-generated types অসাধারণ। Database থেকে frontend পর্যন্ত full type safety পাই।

**Team collaboration** \- schema file documentation হিসেবে কাজ করে আর migrations সবার database sync এ রাখে।

উদাহরণ হিসেবে, একটা banking app অথবা hospital management system definitely Prisma \+ PostgreSQL দিয়ে benefit পাবে কারণ data integrity critical।

## **7\. What is schema migration in Prisma, and why is it important when working across multiple environments (e.g., development and production)?**

Schema migration মূলত আমার database structure এর জন্য version control। যখন আমি Prisma schema change করি (যেমন নতুন field add করা বা table create করা), Prisma migration files generate করে যা exactly বলে দেয় database এ কি কি change করতে হবে।

এটা অনেক important কারণ:

* **Development to Production:** team এর সবাই same database changes apply করতে পারে manually tables alter না করেই  
* **Rollback capability:** যদি কিছু ভুল হয়, আমি previous state এ revert করতে পারি  
* **Track history:** আমি দেখতে পারি আমার database কিভাবে evolve করেছে  
* **Consistency:** Dev, staging, আর production databases সব sync এ থাকে

Migrations ছাড়া, আমাকে manually production databases update করতে হতো, যেটা error-prone আর risky।

## **8\. What are the advantages and disadvantages of MongoDB's flexible (schema-less) structure?**

সুবিধা:

* আমি fast iterate করতে পারি \- schemas alter না করেই নতুন fields add করা যায়  
* একই collection এ different documents আলাদা structures এর হতে পারে  
* Requirements change হলে complex migrations এর দরকার নেই  
* Agile development এর সাথে দারুণ কাজ করে  
* Nested/hierarchical data নিয়ে কাজ করা সহজ

অসুবিধা:

* Built-in schema validation নেই (যদিও Mongoose দিয়ে add করা যায়)  
* Developer এর উপর বেশি responsibility পড়ে data consistency maintain করার  
* Careful না হলে messy data হতে পারে  
* Database level এ business rules enforce করা কঠিন  
* Inconsistent documents থাকলে queries tricky হয়ে যায়

মূলত কথা হলো, flexibility দারুণ কিন্তু with great power comes great responsibility\!

## **9\. What are the pros and cons of validating data in the application (Prisma/Mongoose) versus validating it in the database itself?**

**Application-level validation (Prisma/Mongoose):**

সুবিধা:

* আরো expressive আর customize করা সহজ  
* Users এর জন্য better error messages  
* Complex business logic validation করা যায়  
* Development এর সময় faster feedback

অসুবিধা:

* কেউ যদি directly database access করে তাহলে bypass হয়ে যেতে পারে  
* প্রতিটা application এর নিজস্ব validation দরকার  
* Different apps এর মধ্যে inconsistencies থাকতে পারে

**Database-level validation:**

সুবিধা:

* Data যেভাবেই enter করুক না কেন enforce হয়ে যায় (direct SQL, admin tools ইত্যাদি)  
* Single source of truth  
* Better data integrity guarantee  
* Constraints permanent থাকে

অসুবিধা:

* Less flexible  
* Error messages user-friendly না  
* Complex business rules implement করা কঠিন

সত্যি কথা বলতে, আমার মতে best approach হলো উভয়ই use করা \- application validation user experience এর জন্য আর database constraints final safety net হিসেবে।

## **10\. What is an index in a database, and how does it improve query performance in PostgreSQL or MongoDB?**

Index মূলত একটা book এর index এর মত \- প্রতিটা page পড়ার বদলে আমি index এ দেখে directly সঠিক page এ jump করি।

Databases এ, index একটা data structure (সাধারণত B-tree) তৈরি করে যা quick lookups allow করে। Index ছাড়া, database full table scan করে (প্রতিটা row check করে)। Index থাকলে, সে directly matching rows এ jump করতে পারে।

উদাহরণ, যদি আমি frequently users কে email দিয়ে query করি, email column এ একটা index তৈরি করলে সেই queries অনেক faster হবে \- O(n) থেকে O(log n) complexity এ চলে যাবে।

Tradeoff হলো যে indexes space নেয় আর writes slow করে (INSERT, UPDATE, DELETE) কারণ index কেও update করতে হয়।

## **11\. List and explain three specific indexing techniques in MongoDB and when each should be used.**

**Single Field Index:** একটা field এ তৈরি করা হয়। যখন আমি frequently সেই specific field দিয়ে query করি।

`db.users.createIndex({ email: 1 })`

Use case: Users কে email বা username দিয়ে খুঁজে বের করা।

**Compound Index:** Multiple fields একসাথে index করা। Order matter করে\!

`db.orders.createIndex({ userId: 1, createdAt: -1 })`

Use case: Queries যেখানে আমি user দিয়ে filter করি আর date দিয়ে sort করি, যেমন একজন user এর order history দেখানো।

**Text Index:** Full-text search capabilities এর জন্য special index।

`db.articles.createIndex({ title: "text", content: "text" })`

Use case: Blog posts বা products কে keywords দিয়ে search করা, যেমন একটা search bar functionality।

অন্যান্য useful index হলো Geospatial indexes (location-based queries এর জন্য) আর Multikey indexes (arrays এর জন্য)।

## **12\. How do transactions work in PostgreSQL, and why are they important for data accuracy during multiple operations?**

PostgreSQL এ transactions ACID principles follow করে। আমি multiple operations একটা transaction block এ wrap করি:

`BEGIN;`

`UPDATE accounts SET balance = balance - 100 WHERE id = 1;`

`UPDATE accounts SET balance = balance + 100 WHERE id = 2;`

`COMMIT;`

যদি কিছু fail করে, আমি ROLLBACK করতে পারি আর কিছুই change হবে না। Data accuracy এর জন্য এটা crucial।

কেন এরা important: ধরি accounts এর মধ্যে money transfer করছি। যদি debit succeed করে কিন্তু credit fail করে, money disappear হয়ে যাবে\! Transactions ensure করে হয় both operations succeed করবে নয়তো both fail \- কোনো partial states থাকবে না।

PostgreSQL concurrent transactions ও ভালোভাবে handle করে different isolation levels (READ COMMITTED, SERIALIZABLE, ইত্যাদি) দিয়ে dirty reads বা lost updates এর মত issues prevent করতে।

## **13\. What are the limitations of MongoDB's transaction system, and how can its eventual consistency cause issues in real-world apps?**

MongoDB version 4.0 এ multi-document transactions add করেছে, কিন্তু limitations আছে:

* **Performance overhead:** Transactions regular operations থেকে slower  
* **Limited to replica sets:** Single-node deployments multi-document transactions use করতে পারে না  
* **Time limits:** Transactions default এ 60 seconds পর timeout হয়  
* **Not as mature:** PostgreSQL এর decades এর transaction optimization আছে

**Eventual consistency issues:** MongoDB availability কে prioritize করে, তাই default এ, reads slightly stale data return করতে পারে যদি আমি secondary nodes থেকে read করি। Real-world apps এ, এর মানে হতে পারে:

* একজন user comment post করলো কিন্তু immediately দেখতে পাচ্ছে না  
* Inventory available দেখাচ্ছে কিন্তু just sold হয়ে গেছে  
* Analytics dashboards outdated metrics দেখাচ্ছে

Critical operations যেমন payments এর জন্য, আমাকে carefully write concerns আর read preferences configure করতে হবে consistency ensure করার জন্য, যা complexity add করে।

## **14\. How would you design a system that uses both PostgreSQL and MongoDB? What types of data would go in each database and why?**

আমি polyglot persistence approach use করবো:

**PostgreSQL এর জন্য:**

* User accounts, authentication, আর profiles (strong consistency দরকার)  
* Financial transactions আর payment records (ACID compliance critical)  
* Order management আর inventory (relational data with complex joins)  
* যেকোনো data যেখানে strict referential integrity দরকার

**MongoDB এর জন্য:**

* User activity logs আর analytics events (high write volume)  
* Product catalogs with varying attributes (flexible schema)  
* Real-time chat messages বা notifications (fast reads/writes)  
* Session data আর caching (temporary, unstructured data)

উদাহরণ, একটা e-commerce platform এ:

* PostgreSQL handle করবে users, orders, payments, আর inventory  
* MongoDB store করবে product reviews, user browsing history, recommendation engine data, আর search logs

আমি critical data sync করবো events/message queues (যেমন Kafka বা RabbitMQ) দিয়ে আর API gateways use করবো both databases এর মধ্যে requests coordinate করতে।

## **15\. What are the key challenges when migrating a project from MongoDB to PostgreSQL? Focus on structure, data conversion, and consistency.**

**Structure challenges:**

* Denormalized documents কে normalize করে proper tables এ convert করতে হবে  
* Embedded data কে আলাদা tables এ split করতে হবে relationships সহ  
* Documents এ থাকা arrays এর জন্য junction tables দরকার many-to-many relationships এর জন্য

**Data conversion:**

* ObjectIds vs auto-incrementing integers বা UUIDs  
* Date formats আর types differ করতে পারে  
* Nested objects flatten করতে হবে  
* Schema validation rules convert করতে হবে constraints এ

**Consistency issues:**

* MongoDB তে inconsistent data থাকতে পারে (missing fields, different types)  
* Migration এর আগে invalid data handle বা fix করতে হবে  
* Mongoose use করা application code complete rewrite করতে হবে Prisma/TypeORM এর জন্য  
* Queries translate করতে হবে MongoDB syntax থেকে SQL এ

**Practical steps:**

1. প্রথমে relational schema design করবো  
2. Migration scripts লিখবো data transform আর validate করার জন্য  
3. Production data এর copy দিয়ে thoroughly test করবো  
4. Downtime এর plan করবো বা gradual migration strategy implement করবো  
5. সব application code আর queries update করবো

সবচেয়ে বড় challenge honestly হলো mindset shift \- document-thinking থেকে relational-thinking এ যাওয়া। আমাকে rethink করতে হবে কিভাবে data relate করে আর access করা হয়।

