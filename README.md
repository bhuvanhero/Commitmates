# 🚀 CommitMates – AI-Powered Team Formation Platform

CommitMates is a full-stack platform designed to help students form the perfect teams for hackathons and academic projects through an AI-powered matching system. It connects students with complementary skills, experience levels, and availability to make team formation easier and more effective.

The platform aims to simplify collaboration, encourage teamwork, and help students discover suitable project partners based on their interests and technical abilities.

## 🎯 Project Objectives

- Simplify the process of finding teammates for hackathons and academic projects.
- Match students based on technical skills, experience, and availability.
- Encourage collaboration among students with different skill sets.
- Provide a centralized platform for discovering projects and team opportunities.
- Create a secure and user-friendly environment for student collaboration.

## 🛠️ Tech Stack

- **Backend:** Java 17, Spring Boot, Spring Security (JWT), Spring Data JPA, MySQL
- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Authentication:** JWT-based authentication and BCrypt password encryption
- **Database:** MySQL

## ⚙️ Prerequisites

- Java 17 or higher
- Maven
- Node.js (v18+)
- MySQL Server running on `localhost:3306` (Credentials: `root` / `root`)

## 💻 Setup Instructions

### 1. Backend Setup

1. Ensure your local MySQL server is running.
2. Navigate to the backend directory:

   ```bash
   cd commitmates-backend
   ```

3. Run the Spring Boot application (the database `commitmates_db` and tables will be created automatically):

   ```bash
   .\mvnw.cmd spring-boot:run
   ```

   The backend will run on `http://localhost:8080`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

   ```bash
   cd commitmates-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`.

## ✨ Core Features

- **Intelligent Matching:** Uses a weighted scoring algorithm to match students based on skills, experience level, and availability.
- **Project Discovery:** Browse a central board of projects and team requests.
- **Secure Authentication:** Uses JWT and BCrypt for secure authentication and password protection.
- **Modern UI:** A responsive, animated, dark-mode interface built with Tailwind CSS.
- **Team Collaboration:** Helps students connect with potential teammates who complement their technical strengths.

## 🌟 Benefits of CommitMates

- Reduces the time and effort required to find suitable teammates.
- Helps students discover collaborators with complementary technical skills.
- Encourages interdisciplinary teamwork and knowledge sharing.
- Makes hackathon and academic project team formation more organized.

## 🔮 Future Enhancements

- Advanced AI-based team recommendations.
- Real-time messaging between students.
- Team workspace for project coordination.
- Notifications for team invitations and project updates.
- GitHub integration to showcase coding skills and project contributions.

## 📌 Project Summary

CommitMates aims to bridge the gap between students looking for project partners and teams searching for the right talent. By combining intelligent matching, project discovery, and secure authentication, it provides a convenient platform for building stronger and more effective student teams.

---

**Built to connect skills, create teams, and turn ideas into projects.** 🚀