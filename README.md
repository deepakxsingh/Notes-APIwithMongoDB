# Notes API with MongoDB

A simple and robust RESTful API for managing notes, built with **Node.js**, **Express**, and **MongoDB**. This project provides a fully functional backend to Create, Read, Update, and Delete (CRUD) notes.

## 🚀 Features

- **CRUD Operations**: Full support for creating, retrieving, updating, and deleting notes.
- **MongoDB Integration**: Uses `mongoose` for object data modeling and easy database interactions.
- **ES Modules**: Modern JavaScript syntax utilizing `import`/`export` (`"type": "module"`).
- **Environment Configuration**: Secure environment variable management and validation for configuration.
- **Error Handling**: Basic validation to ensure required environment variables are set before starting.

---

## 🛠️ Tech Stack

- **Node.js**: JavaScript runtime environment.
- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js.
- **MongoDB & Mongoose**: NoSQL Database and Object Data Modeling (ODM) library for MongoDB and Node.js.
- **Dotenv**: Zero-dependency module that loads environment variables from a `.env` file.
- **Nodemon**: Utility that automatically restarts the node application when file changes in the directory are detected (dev dependency).

---

## 📂 Project Structure

```text
NotesWithMongoDB/
├── .env                  # Environment variables (PORT, MONGO_URI)
├── package.json          # Project metadata and dependencies
├── server.js             # Entry point (Starts DB and Express server)
└── src/
    ├── app.js            # Express app configuration and routing
    ├── config/
    │   └── config.js     # Validates and exports environment variables
    ├── db/
    │   └── db.js         # MongoDB connection setup
    └── models/
        └── notes.model.js# Mongoose schema for a Note
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description | Request Body (JSON) |
| :--- | :--- | :--- | :--- |
| **POST** | `/notes` | Create a new note | `{ "title": "String", "description": "String" }` |
| **GET** | `/notes` | Retrieve all notes | None |
| **PATCH** | `/notes/:id` | Update a specific note | `{ "title": "String", "description": "String" }` |
| **DELETE** | `/notes/:id` | Delete a specific note | None |

---

## ⚙️ Installation & Setup (How to Clone)

Follow these steps to get the project up and running on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v16+ recommended).
- A MongoDB cluster URL (e.g., [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)) or a local MongoDB server running.

### 1. Clone the repository

Open your terminal and run:

```bash
git clone <your-repository-url>
cd NotesWithMongoDB
```

*(Note: Replace `<your-repository-url>` with the actual URL of your Git repository).*

### 2. Install Dependencies

Install all required packages listed in `package.json`:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (at the same level as `package.json`) and add the following variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```
*Note: Ensure you replace `your_mongodb_connection_string` with your actual MongoDB URI. The application will throw an error and fail to start if these variables are missing.*

### 4. Start the Application

To start the server in development mode (with auto-reload powered by `nodemon`):

```bash
npm run dev
```

You should see output similar to:
```text
Server is running on localhost:3000
```
*(And a corresponding log indicating a successful database connection).*

---

## 💡 Usage Example

Once the server is running, you can test the API using tools like **Postman**, **Insomnia**, or **cURL**.

**Example: Creating a Note (cURL)**
```bash
curl -X POST http://localhost:3000/notes \
-H "Content-Type: application/json" \
-d '{"title": "Grocery List", "description": "Milk, Eggs, Bread"}'
```
