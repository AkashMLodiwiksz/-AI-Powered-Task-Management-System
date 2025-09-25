const OpenAI = require('openai');

class AIService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  async processNaturalLanguageTask(input) {
    try {
      const prompt = `
        Analyze the following task input and extract structured information:
        "${input}"
        
        Please respond with a JSON object containing:
        - title: A clear, concise task title
        - description: Detailed description of the task
        - category: Most appropriate category (Work, Personal, Urgent, Research, Development, Meeting, or suggest a new one)
        - priority: Priority level (1=lowest, 5=highest)
        - estimated_hours: Estimated hours to complete (as a number)
        - due_date: Suggested due date in YYYY-MM-DD format (if mentioned or can be inferred)
        - insights: Brief AI insights about the task complexity and recommendations
        
        Only respond with valid JSON, no additional text.
      `;

      const response = await this.openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 500
      });

      const result = JSON.parse(response.choices[0].message.content);
      
      // Validate and set defaults
      result.priority = Math.max(1, Math.min(5, result.priority || 3));
      result.estimated_hours = Math.max(0.1, result.estimated_hours || 1);
      
      return result;
    } catch (error) {
      console.error('AI processing error:', error.message);
      
      // Fallback parsing
      return {
        title: input.length > 50 ? input.substring(0, 50) + '...' : input,
        description: input,
        category: 'Work',
        priority: 3,
        estimated_hours: 1,
        due_date: null,
        insights: 'AI processing unavailable - using defaults'
      };
    }
  }

  async predictCompletionTime(tasks) {
    try {
      const taskSummary = tasks.map(task => ({
        title: task.title,
        priority: task.priority,
        estimated_hours: task.estimated_hours,
        category: task.category
      }));

      const prompt = `
        Given these pending tasks:
        ${JSON.stringify(taskSummary, null, 2)}
        
        Analyze the workload and provide:
        1. Optimal scheduling order
        2. Predicted completion dates
        3. Workload balance recommendations
        
        Respond with JSON containing:
        - schedule: Array of task titles in optimal order
        - predictions: Object with task titles as keys and predicted completion dates (YYYY-MM-DD) as values
        - recommendations: Array of string recommendations for better productivity
        
        Only respond with valid JSON.
      `;

      const response = await this.openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
        max_tokens: 600
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Prediction error:', error.message);
      return {
        schedule: tasks.map(t => t.title),
        predictions: {},
        recommendations: ['AI scheduling unavailable - prioritize by due date and priority level']
      };
    }
  }

  async categorizeTasks(tasks) {
    try {
      const taskTitles = tasks.map(task => task.title).join('\n');
      
      const prompt = `
        Analyze these task titles and suggest optimal categories:
        ${taskTitles}
        
        Respond with JSON containing:
        - suggestions: Object with task titles as keys and suggested categories as values
        - new_categories: Array of new category suggestions that would be useful
        
        Only respond with valid JSON.
      `;

      const response = await this.openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 400
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Categorization error:', error.message);
      return {
        suggestions: {},
        new_categories: []
      };
    }
  }
}

module.exports = new AIService();