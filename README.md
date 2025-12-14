# YouTube Frontend Clone for Custom Video Search

This project is a frontend clone of YouTube, designed specifically for custom video searches. It provides a simple and familiar interface for users to find YouTube videos.

---

## How It Works

The application has two main parts:

1.  **Frontend (React)**: A user interface built with React that you see and interact with in the browser.
2.  **Backend (Python)**: A simple server located in the `backend_python` folder. This backend uses the official YouTube Data API to fetch video search results, acting as a bridge between the frontend and YouTube.

---

## 1. Backend Setup (YouTube API)

Before you can run the frontend, you need to set up the Python backend on your local machine.

1.  **Navigate to the backend directory:**
    ```bash
    cd backend_python
    ```

2.  **Create a virtual environment and install dependencies:**
    ```bash
    # Create a virtual environment
    python3 -m venv venv
    
    # Activate it
    source venv/bin/activate
    # On Windows, use: venv\Scripts\activate

    # Install the required Python packages
    pip install -r requirements.txt
    ```

3.  **Set Your YouTube API Key:**
    - You must have a valid YouTube Data API v3 key from the [Google Cloud Console](https://console.cloud.google.com/apis/library/youtube.googleapis.com).
    - Set this key as an environment variable in your terminal:
      ```bash
      export YOUTUBE_API_KEY='your_api_key_here'
      ```
    > **Important**: Replace `'your_api_key_here'` with your actual key. The backend will not work without it.

4.  **Run the Backend Server:**
    ```bash
    python app.py
    ```
    The backend will now be running on `http://localhost:8000`. Keep this terminal window open.

---

## 2. Basic Commands to Run and Use

With the backend running, open a **new terminal window** and follow these steps to start the frontend.

1.  **Install frontend dependencies:**
    (Make sure you are in the main project directory, not `backend_python`)
    ```bash
    yarn install
    ```

2.  **Start the frontend application:**
    ```bash
    yarn start
    ```

3.  **Use the Application:**
    - Your browser should automatically open to `http://localhost:3000`.
    - Use the search bar at the top of the page to search for YouTube videos.
