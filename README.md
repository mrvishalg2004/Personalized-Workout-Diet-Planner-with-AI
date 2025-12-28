# StudentFit AI

StudentFit AI is a web application built with Next.js that leverages the power of Generative AI to provide personalized fitness and diet plans tailored specifically for students. It considers various factors like fitness goals, activity levels, available resources, dietary preferences, and budget to generate a comprehensive and easy-to-follow plan.

![StudentFit AI Screenshot](https://storage.googleapis.com/aifire.dev/public/screenshots/student-fit-ai.png)

## ✨ Features

- **Personalized Plan Generation:** Creates unique workout and diet plans based on user-provided data.
- **Student-Focused:** Considers student-specific constraints like budget and busy schedules.
- **Interactive UI:** A multi-step form for data collection and a clean, organized display for the generated plans.
- **AI-Powered:** Uses Google's Gemini model via Genkit to generate intelligent and practical recommendations.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **AI Integration:** [Genkit](https://firebase.google.com/docs/genkit)
- **AI Model:** [Google Gemini](https://deepmind.google/technologies/gemini/)
- **Form Management:** [React Hook Form](https://react-hook-form.com/)
- **Schema Validation:** [Zod](https://zod.dev/)

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en) (v18 or later recommended)
- [npm](https://www.npmjs.com/get-npm) or [yarn](https://classic.yarnpkg.com/en/docs/install/)

### Installation

1.  **Clone the repository (if applicable) or download the source code.**

2.  **Install dependencies:**
    Open your terminal in the project root and run:
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env` in the root of your project and add your Google Gemini API key:
    ```env
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```
    You can obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Running the Application

This project requires running two separate development servers concurrently: one for the Next.js frontend and another for the Genkit AI flows.

1.  **Start the Next.js development server:**
    ```bash
    npm run dev
    ```
    This will start the frontend on [http://localhost:9002](http://localhost:9002).

2.  **Start the Genkit development server:**
    In a separate terminal window, run:
    ```bash
    npm run genkit:dev
    ```
    This will start the Genkit development UI on [http://localhost:4000](http://localhost:4000), where you can inspect and test your AI flows.

Now, you can access the web application by navigating to [http://localhost:9002](http://localhost:9002) in your browser.

## 📁 Project Structure

Here's an overview of the key directories and files in the project:

```
src
├── ai
│   ├── flows/         # Contains all Genkit AI flows
│   └── genkit.ts      # Genkit configuration
├── app
│   ├── dashboard/     # Dashboard page and layout
│   ├── actions.ts     # Server Actions for form submissions
│   ├── globals.css    # Global CSS and Tailwind directives
│   └── page.tsx       # Landing page
├── components
│   ├── dashboard/     # Components specific to the dashboard
│   └── ui/            # Reusable UI components from ShadCN
├── hooks
│   ├── use-toast.ts   # Custom hook for toast notifications
│   └── use-mobile.ts  # Custom hook to detect mobile viewports
├── lib
│   ├── types.ts       # TypeScript type definitions and Zod schemas
│   └── utils.ts       # Utility functions
└── ...
```
