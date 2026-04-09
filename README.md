# ⚔️ AI Battle Arena

##  Overview

AI Battle Arena is a full-stack web application where multiple AI models compete by answering user queries. The responses are evaluated by a backend judge logic, which assigns scores and determines the winner.

This project demonstrates real-world integration of multiple AI APIs, response evaluation, and interactive UI.

---

##  Features

* 🤖 Dual AI Model Responses (Mistral & Cohere)
* ⚖️ Automated Judge System (backend logic)
* 🏆 Winner Selection with reasoning
* 📊 Score Comparison
* 💬 Interactive UI for asking questions
* ⚡ Real-time response rendering

---

##  Tech Stack

### Frontend

* JavaScript (React)
* Tailwind CSS
* Framer Motion

### Backend

* TypeScript (Node.js + Express)
* AI Model Integrations
* Custom Judge Logic

### APIs Used

* Mistral API
* Cohere API

---

## 📂 Project Structure

```
ai-battle-arena/
│
├── frontend/
│   ├── src/
│   ├── components/
│   └── pages/
│
├── backend/
│   ├── src/
│   ├── services/
│   ├── models/
│   └── controllers/
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/your-username/ai-battle-arena.git
cd ai-battle-arena
```

---

### 2. Backend Setup (TypeScript)

```
cd backend
npm install
```

Create a `.env` file:

```
MISTRAL_API_KEY=your_key
COHERE_API_KEY=your_key
PORT=3000
```

Run backend:

```
npm run dev
```

---

### 3. Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 How It Works

1. User submits a question from frontend
2. Backend sends the query to both AI models
3. Both responses are received
4. Judge logic evaluates:
   * Accuracy
   * Clarity
   * Relevance
5. Scores are assigned
6. Winner is declared with explanation
7. Results are sent back to frontend

---

## 🧠 Judge Logic (Concept)

* Compares responses using predefined rules
* Evaluates quality based on structured criteria
* Returns:

  * Score for each model
  * Winner
  * Reason for decision

---

## ⚠️ Challenges Faced

* Handling inconsistent AI responses
* Designing fair judging logic
* Managing async API calls
* UI synchronization for dual responses

---

## 📈 Future Improvements

* Add more AI models (Gemini, GPT, etc.)
* Improve judge using ML-based evaluation
* Leaderboard system
* User authentication

---

## 🧑‍💻 Author

Shivani Tiwari

---

## 📌 Notes

* This project is for educational and experimental purposes
* AI responses may vary and are not always accurate

---

## ⭐ If you like this project

Give it a star on GitHub ⭐
