# AI-Powered Task Management System

A smart project management tool that uses AI to automatically categorize tasks, predict completion times, and suggest optimal task scheduling.

## 🚀 Features

### AI-Powered Capabilities
- **Natural Language Task Creation**: Describe tasks in plain English
- **Automatic Categorization**: AI categorizes tasks intelligently
- **Priority Scoring**: Smart priority assignment based on task content
- **Deadline Prediction**: AI suggests optimal due dates
- **Schedule Optimization**: Get AI recommendations for task ordering
- **Time Estimation**: Automatic estimation of task completion time

### Core Functionality
- Create, read, update, and delete tasks
- Filter tasks by status, category, and priority
- Dashboard with comprehensive statistics
- Real-time task status updates
- Responsive web interface

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **SQLite** database
- **OpenAI API** for AI features
- **RESTful API** architecture

### Frontend
- **React** 18 with Material-UI
- **Axios** for API communication
- **React Hot Toast** for notifications
- **Responsive design** for all devices

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key (optional - system works with fallback responses)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/AkashMLodiwiksz/-AI-Powered-Task-Management-System.git
   cd -AI-Powered-Task-Management-System
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client && npm install && cd ..
   ```

3. **Environment Configuration**
   ```bash
   # Copy environment template
   cp .env.example .env
   
   # Edit .env file with your settings
   nano .env
   ```

4. **Environment Variables**
   ```
   PORT=5000
   NODE_ENV=development
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-3.5-turbo
   DB_PATH=./database/tasks.db
   CLIENT_URL=http://localhost:3000
   ```

## 🚀 Running the Application

### Development Mode (Both Backend & Frontend)
```bash
npm run dev-full
```

### Backend Only
```bash
npm run dev
```

### Frontend Only
```bash
npm run client
```

### Production Build
```bash
npm run build
npm start
```

## 📊 API Endpoints

### Tasks
- `POST /api/tasks` - Create task with natural language input
- `GET /api/tasks` - Get all tasks (with optional filters)
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### AI Features
- `POST /api/tasks/ai/schedule` - Get AI scheduling suggestions
- `POST /api/tasks/ai/categorize` - Get AI categorization suggestions

### Statistics
- `GET /api/tasks/stats/overview` - Get task statistics

### Health Check
- `GET /health` - Server health status

## 💡 Usage Examples

### Creating Tasks with Natural Language

Instead of filling out forms, just describe what you need to do:

```
"Prepare presentation for quarterly review meeting next Friday"
```

The AI will automatically:
- Extract title: "Prepare Quarterly Review Presentation"
- Set category: "Work"
- Assign priority: 4 (High)
- Estimate time: 3 hours
- Set due date: Next Friday
- Provide insights about complexity

### More Examples
```
"Schedule dentist appointment for next week"
"Research React 18 features and write documentation"
"Plan family vacation for summer 2024"
"Review customer feedback emails and respond"
```

## 🎯 AI Features in Detail

### 1. Natural Language Processing
The system understands context from your task descriptions and extracts:
- Task titles and descriptions
- Urgency and priority levels
- Time estimates
- Due dates
- Appropriate categories

### 2. Smart Scheduling
AI analyzes your pending tasks and provides:
- Optimal task ordering
- Predicted completion dates
- Workload balance recommendations
- Productivity insights

### 3. Automatic Categorization
Tasks are intelligently sorted into categories like:
- Work, Personal, Urgent
- Research, Development, Meeting
- Custom categories based on your workflow

## 🎨 User Interface

### Dashboard
- Overview of all tasks and statistics
- Completion rates and time tracking
- AI-powered scheduling suggestions
- Workload analysis

### Task Management
- Clean, intuitive task cards
- Status indicators and priority levels
- Quick actions (complete, edit, delete)
- Advanced filtering options

### AI Insights
- Real-time AI suggestions
- Task complexity analysis
- Productivity recommendations
- Schedule optimization

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🔧 Configuration

### Database
The system uses SQLite by default, which requires no additional setup. The database file is created automatically in the `database/` directory.

### AI Integration
- **With OpenAI API**: Full AI features including natural language processing, smart categorization, and scheduling optimization
- **Without API Key**: System works with intelligent fallbacks and basic functionality

### Customization
- Modify categories in `server/config/database.js`
- Adjust AI prompts in `server/services/aiService.js`
- Customize UI theme in `client/src/App.js`

## 📱 Screenshots

The application features a modern, responsive interface with:
- Clean dashboard with statistics
- Intuitive task creation form
- Smart task cards with AI insights
- Mobile-friendly design

## 🚀 Deployment

### Docker (Recommended)
```bash
# Build and run with Docker
docker build -t ai-task-manager .
docker run -p 5000:5000 -p 3000:3000 ai-task-manager
```

### Traditional Hosting
1. Build the React app: `npm run build`
2. Serve static files from Express
3. Set environment variables
4. Start the server: `npm start`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔮 Future Enhancements

- **Calendar Integration**: Sync with Google Calendar, Outlook
- **Team Collaboration**: Multi-user support and sharing
- **Advanced Analytics**: Detailed productivity insights
- **Mobile App**: Native iOS and Android applications
- **Integrations**: Slack, Trello, Jira connections
- **Voice Input**: Create tasks using voice commands
- **Smart Notifications**: AI-driven reminders and alerts

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/AkashMLodiwiksz/-AI-Powered-Task-Management-System/issues) page
2. Create a new issue with detailed information
3. For urgent matters, contact the maintainers

---

**Made with ❤️ and AI** - Transform your productivity with intelligent task management!