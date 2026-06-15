# 📝 MERN Todo List Application

A simple and responsive Todo List Application built using **React.js**, **Node.js**, **Express.js**, and **MongoDB**. The application allows users to create, view, update, and delete tasks through a connected frontend and backend architecture.

---

## 🚀 Features

- Add new tasks
- View all tasks
- Delete tasks
- Update existing tasks
- REST API integration
- MongoDB database storage
- React frontend with Axios API calls
- Express.js backend with CRUD operations

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS

---

## 📂 Project Structure

```
Todo-App/
│
├── frontend/
│   ├── App.js
│   ├── App.css
│   └── package.json
│
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── todoModel.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

---

### 2️⃣ Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Required packages:

```bash
npm install express mongoose cors
```

Start MongoDB locally.

Run the backend server:

```bash
node server.js
```

Backend will run at:

```bash
http://localhost:3000
```

---

### 3️⃣ Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Required package:

```bash
npm install axios
```

Start React application:

```bash
npm start
```

Frontend will run at:

```bash
http://localhost:3001
```

(or the default React port)

---

## 🗄️ Database Configuration

MongoDB Connection:

```javascript
mongodb://127.0.0.1:27017/task
```

Database Name:

```bash
task
```

Collection:

```bash
todos
```

---

## 📡 API Endpoints

### Get All Tasks

```http
GET /getTask
```

Response:

```json
{
  "status": "success",
  "posted": [
    {
      "_id": "123",
      "title": "Learn MERN",
      "completed": false
    }
  ]
}
```

---

### Add Task

```http
POST /postTask
```

Request Body:

```json
{
  "title": "Complete Project"
}
```

---

### Update Task

```http
PUT /update/:id
```

Request Body:

```json
{
  "title": "Updated Task",
  "completed": true
}
```

---

### Delete Task

```http
DELETE /delete/:id
```

---

## 📷 Application Workflow

1. User enters a task in React UI.
2. Axios sends a POST request to Express server.
3. Express stores task in MongoDB.
4. React fetches tasks using GET API.
5. Tasks are displayed dynamically.
6. User can delete or update tasks through API endpoints.

---

## 🔮 Future Enhancements

- User Authentication (JWT)
- Task Completion Toggle
- Due Dates
- Search Tasks
- Filter Completed/Pending Tasks
- Dark Mode
- Responsive UI Improvements

---

## 👩‍💻 Author

**Manasa Devi Akula**

- GitHub: https://github.com/Manasadeviakula
- LinkedIn: https://www.linkedin.com/in/manasa-devi-akula-a36a51375

---

## 📜 License

This project is open-source and available under the MIT License.
