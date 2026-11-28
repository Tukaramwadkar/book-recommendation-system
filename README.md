

\# Book Recommendation System



\## Project Overview



The Book Recommendation System is a web-based application developed using Java Spring Boot and MySQL.



It allows users to explore books, search for books, submit reviews and ratings, and receive book recommendations. Administrators can manage books and registered users.



\## Technologies Used



\### Backend

\- Java

\- Spring Boot

\- Spring Security

\- Spring Data JPA

\- JWT Authentication

\- Maven



\### Frontend

\- HTML5

\- CSS3

\- Bootstrap

\- JavaScript



\### Database

\- MySQL



\### Development Tools

\- Visual Studio Code

\- MySQL Command Line Client

\- Apache Maven



\## Features



\### User Features

\- User Registration

\- User Login and Logout

\- JWT Authentication

\- Browse Available Books

\- Search Books

\- Filter Books by Category

\- View Book Details

\- Submit Reviews and Ratings

\- View Average Ratings

\- Get Book Recommendations



\### Admin Features

\- Admin Login

\- Admin Dashboard

\- View Total Books

\- Add New Books

\- Edit Existing Books

\- Delete Books

\- View Registered Users

\- Role-Based Access Control



\## Project Structure



```text

book-recommendation/

│

├── frontend/

│   ├── css/

│   ├── js/

│   ├── index.html

│   ├── login.html

│   ├── register.html

│   └── other HTML pages

│

├── src/

│   └── main/

│       ├── java/

│       └── resources/

│

├── pom.xml

└── README.md

```



\## Database Configuration



Create a MySQL database:



```sql

CREATE DATABASE book\_recommendation;

```



Configure your MySQL database username and password in:



`src/main/resources/application.properties`



\## How to Run the Project



\### 1. Start the Backend



Open CMD inside the project folder and execute:



```cmd

mvn spring-boot:run

```



Backend URL:



http://localhost:8080



\### 2. Start the Frontend



Open the frontend folder in Visual Studio Code.



Run `index.html` using the Live Server extension.



\### 3. Access the Application



Open the frontend URL provided by Live Server in your browser.



\## Security



\- JWT-based authentication

\- Password encryption

\- Role-based authorization

\- Protected Admin APIs

\- User and Admin access control



\## Future Enhancements



\- Advanced recommendation algorithms

\- Book cover image uploads

\- Wishlist functionality

\- Pagination and sorting

\- Deployment to cloud hosting



\## Author



Developed as a Java Full Stack Development Project.



