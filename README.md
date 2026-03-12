# Online Liquor Store - E-Commerce Web Application

This is an individual project developed for the **CCS2552 – Service Oriented Web Applications** course at the **University of Sri Jayewardenepura, Faculty of Computing**.

## 🚀 Project Overview
The application is a simple e-commerce platform that allows users to browse liquor products and manage a shopping cart. The project demonstrates a **Service-Oriented Architecture (SOA)** by decoupling the front-end (HTML/JS) from the back-end (Spring Boot REST API).

## 🛠️ Tech Stack
* **Front-end:** HTML5, CSS3, JavaScript (Vanilla)
* **Back-end:** Java Spring Boot 3.x (Spring Web, Spring Data JPA)
* **Database:** MySQL / MariaDB
* **Build Tool:** Maven

## 📂 System Architecture
The system follows a **3-Tier Architecture**:
1.  **Presentation Layer:** Responsive web interface built with HTML and CSS.
2.  **Logic Layer (REST API):** Spring Boot controllers handle HTTP requests and business logic.
3.  **Data Layer:** MySQL database managed via Hibernate/JPA.

[Image of 3-tier web architecture diagram showing Client, Server, and Database layers]

## ✨ Key Features
-   **Dynamic Product Listing:** Fetches real-time product data from the MySQL database via REST API.
-   **Shopping Cart Operations:** -   Add products to the cart.
    -   Remove products from the cart.
    -   Update item quantities with automatic total price calculation.
-   **CORS Enabled:** Secured cross-origin communication between the front-end and back-end.

## ⚙️ Setup and Installation

### 1. Database Configuration
1. Open MySQL Workbench or XAMPP Control Panel.
2. Create a database: `CREATE DATABASE liquor_store;`
3. Create the products table and insert sample data:
```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    category VARCHAR(100),
    price DOUBLE,
    stock_quantity INT,
    image_url VARCHAR(500)
);
