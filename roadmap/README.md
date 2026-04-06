# Training Roadmap for Website Maintenance Team

Welcome to the training program! This roadmap is designed to help you gain the essential knowledge and skills needed to maintain and work on the website. The focus will be on learning the basics of the tools and technologies used in the website, allowing you to confidently handle everyday tasks. 

## Objectives
By the end of this training, you should be able to:
1. Understand the basics of the tools and technologies used in the website.
2. Edit and add simple React components in the frontend.
3. Use Strapi for content management without diving into its internal workings.
4. Perform basic operations with Docker and Docker Compose.
5. Understand and make minor changes to the website's deployment stack (Nginx, Postgres, etc.).

---

## Week 1: Introduction and Setup
### Day 1: Overview of the Website Stack
- **Topics**:
  - What is the website about?
  - Overview of the technologies used: Next.js, Strapi, Docker, Docker Compose, Nginx, Postgres.
  - How these technologies work together.
- **Goals**:
  - Understand the high-level architecture of the website.
  - Know each tool's purpose in the stack.

### Day 2: Basics of Docker and Development Setup
- **Topics**:
  - Introduction to Docker and Docker Compose.
  - What are Docker images and containers?
  - Installing Docker and Docker Compose.
  - Cloning the project repository and setting up the local environment.
  - Overview of the `docker-compose.yml` file.
- **Hands-On**:
  - Walk through setting up the project locally using Docker Compose.
  - Start and stop the website using Docker Compose commands.
  - Check the status of containers.

### Day 3: Development Environment Practice
- **Topics**:
  - Chatbot overview.
  - Troubleshooting environment setup issues.
  - Basic debugging techniques.
- **Hands-On**:
  - Simulate common setup issues and resolve them.
  - Review logs of Docker containers for debugging.

---

## Week 2: Frontend (Next.js)
### Day 1: Basics of React and Next.js
- **Topics**:
  - What is React? What is Next.js?
  - Understanding React components, props, and state.
  - Basics of Next.js pages and routing.
- **Hands-On**:
  - Modify a simple React component.
  - Add a new page to the Next.js app.

### Day 2: Working with React Components
- **Topics**:
  - How to read and understand React code.
  - Editing existing components.
  - Adding basic components (e.g., buttons, forms).
- **Hands-On**:
  - Add a new button or form to the application.

### Day 3: Styling using Tailwind
- **Topics**:
  - Overview of Tailwind.
  - Making minor visual changes to components.
- **Hands-On**:
  - Update the styles of an existing component.
  - Add responsive styles to a page.

---

## Week 3: Backend (Strapi)
### Day 1: Introduction to Strapi
- **Topics**:
  - What is a headless CMS?
  - Overview of Strapi and its role in the website.
  - Navigating the Strapi admin dashboard.
- **Hands-On**:
  - Log in to the Strapi dashboard.
  - Create a new content type (e.g., Blog Post).

### Day 2: Managing Content in Strapi
- **Topics**:
  - Adding, editing, and deleting content.
  - Uploading media files.
  - Managing roles and permissions (basic).
- **Hands-On**:
  - Add a new blog post or piece of content.
  - Change an image in the media library.

### Day 3: Extending Content Models
- **Topics**:
  - Adding fields to existing content types.
  - Configuring relations between content types.
- **Hands-On**:
  - Add a new field to a content type.
  - Create a relation between two content types.

---

## Week 4: Deployment Stack
### Day 1: Nginx Basics
- **Topics**:
  - Understanding Nginx as a reverse proxy.
  - Basics of Nginx configuration (e.g., where files are located).
- **Hands-On**:
  - Locate the Nginx configuration file.
  - Make a minor configuration change (e.g., update a server block).

### Day 2: Postgres Basics
- **Topics**:
  - Overview of Postgres and its role in the website.
  - Managing the database using a database client or CLI.
- **Hands-On**:
  - Run a simple SQL query on Postgres (e.g., SELECT * FROM a table).
  - Add a basic table or modify an existing one.

### Day 3: Troubleshooting and Debugging
- **Topics**:
  - Debugging issues in the deployment stack.
  - Reading logs from Docker containers and Nginx.
- **Hands-On**:
  - Simulate and troubleshoot a common deployment issue (e.g., database connection error).

---

## Week 5: Putting It All Together
### Day 1: Review and Practice
- **Topics**:
  - Review all the topics covered.
  - Address any lingering questions.
- **Hands-On**:
  - Work on a small task that combines frontend, backend, and deployment.

### Day 2: Practice Session
- **Topics**:
  - Work on a real-world scenario.
- **Hands-On**:
  - Add a feature or update both the frontend and backend, then deploy locally.

### Day 3: Final Assessment
- **Topics**:
  - A small practical assessment to test the knowledge gained.
- **Hands-On**:
  - Tasks include editing React components, adding content in Strapi, and restarting containers using Docker Compose.

---

## Resources
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Strapi Documentation](https://strapi.io/documentation)
- [Docker Documentation](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Postgres Documentation](https://www.postgresql.org/docs/)

---

## Notes
- This roadmap is designed for beginners with little to no prior experience.
- Feel free to ask questions and seek help during the training sessions.
- Don't worry about mastering everything, focus on understanding the basics and building confidence.

Happy learning!
