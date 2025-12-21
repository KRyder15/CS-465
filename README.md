Travlr Getaways – Full Stack Web Application
CS 465: Full Stack Development I
Module Eight Journal Reflection and README

Architecture

This project was developed as a full stack web application designed to support both customer-facing functionality and administrative management. Two distinct frontend approaches were used to meet different user needs. The customer-facing portion of the application was built using Express with server-side rendered HTML templates and JavaScript. This approach allows pages to be dynamically generated on the server using data retrieved from the database, which results in fast load times and a straightforward browsing experience for users searching for travel packages or viewing trip information.

The administrative portion of the application was implemented as a single-page application using Angular. Unlike the Express-rendered pages, the Angular SPA runs entirely in the browser and communicates with the backend through API calls. This design enables a more responsive and interactive experience for administrators, allowing them to manage trips, pricing, and content without full page reloads. Angular’s component-based structure supports separation of concerns, making the codebase easier to organize, maintain, and extend as new features are added.

The backend of the application was built using Node.js and Express, providing RESTful API endpoints that serve both the customer site and the admin SPA. MongoDB was selected as the database technology because it is a NoSQL document-based database that integrates naturally with JavaScript-based applications. MongoDB stores data in flexible, JSON-like documents, which makes it easier to modify schemas over time as application requirements evolve. This flexibility was especially beneficial for managing travel packages, which may change in structure as new attributes such as images, descriptions, or pricing models are introduced.

Functionality

JSON plays a central role in connecting the frontend and backend components of this application. While JavaScript is a full programming language used to define application logic, JSON is strictly a data format used to represent and transmit structured data. In this project, JSON was used to send travel package data between the server and client through API responses and requests. This allowed both the Express frontend and the Angular SPA to consume the same data in a consistent and predictable format.

Throughout development, code refactoring was necessary to improve both functionality and efficiency. As features expanded, repetitive logic was consolidated into shared services and reusable components. In the Angular admin application, data access logic was moved into dedicated services, reducing duplication and making it easier to manage API communication from a single location. User interface components such as trip cards, edit forms, and lists were reused across multiple views, which improved consistency and reduced the likelihood of errors.

Reusable UI components also made the application more maintainable and scalable. When updates were needed, changes could be made in one place rather than across multiple files. This approach improved development efficiency and reinforced best practices used in professional software development environments. Overall, refactoring and component reuse contributed to cleaner code, better performance, and a more reliable user experience.

Testing

Testing was an essential part of validating the functionality of this full stack application. API testing focused on ensuring that each endpoint correctly handled HTTP methods such as GET, POST, PUT, and DELETE. Requests were tested to confirm that the backend returned appropriate responses, updated the database correctly, and handled invalid input gracefully. Testing also ensured that data retrieved from the database was accurately rendered on both the customer-facing site and the admin SPA.

Security added additional complexity to the testing process. Administrative routes were protected using authentication mechanisms that restrict access to authorized users only. Testing involved verifying that unauthenticated users were denied access to protected endpoints, while authenticated users could successfully log in and perform administrative actions. This process emphasized the importance of securing sensitive operations and validating both user credentials and permissions in a full stack environment.

Understanding how endpoints, HTTP methods, and authentication work together was critical to ensuring the application functioned as intended. Testing confirmed that the frontend and backend communicated securely and reliably, reinforcing the need for careful validation at every layer of the application.

Reflection

This course played a significant role in helping me reach my professional goals by providing practical experience with modern full stack web development. Building a complete application from initial architecture through final deployment strengthened my understanding of how frontend frameworks, backend servers, databases, and security mechanisms work together as a unified system. The project closely mirrored real-world development workflows, including debugging, refactoring, testing, and iterative improvement.

Through this course, I developed and refined skills in Angular, Express, Node.js, MongoDB, RESTful API design, and authentication. I also gained confidence in structuring scalable applications and troubleshooting issues that arise when integrating multiple technologies. These skills are directly applicable to industry roles in software development and make me a more competitive and marketable candidate.

Completing this project has reinforced my interest in full stack development and provided a strong portfolio artifact that demonstrates my ability to design, build, secure, and test a production-style web application. The experience gained in this course will serve as a foundation for continued learning and professional growth in the field of computer science.
