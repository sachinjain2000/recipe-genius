# 🍳 RecipeGenius - AI-Powered Recipe Generator

> Transform your ingredients into delicious recipes with the power of Qwen2.5 AI

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Hugging_Face-yellow)](https://huggingface.co/spaces/Sachinjain2000/recipe-genius)
[![GitHub](https://img.shields.io/badge/GitHub-RecipeGenius-blue)](https://github.com/sachinjain2000/recipe-genius)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌟 What is RecipeGenius?

RecipeGenius is a full-stack web application that uses **Qwen2.5-0.5B**, a modern small language model, to generate personalized recipes based on your available ingredients, dietary preferences, and cooking constraints. Whether you're a home cook looking to reduce food waste, someone with specific dietary needs, or an adventurous chef exploring new cuisines, RecipeGenius has you covered.

**Why This Project Matters**: Food waste is a global problem, with households discarding 17% of available food annually. RecipeGenius helps users discover creative ways to use ingredients they already have, reducing waste while encouraging culinary exploration.

---

## ✨ Key Features

RecipeGenius combines practical functionality with cutting-edge AI technology to deliver a seamless cooking experience.

### 🤖 AI-Powered Recipe Generation
The application uses **Qwen2.5-0.5B-Instruct**, a 500-million parameter language model optimized for CPU execution. Unlike larger models that require expensive GPU infrastructure, Qwen2.5 runs efficiently on standard hardware while maintaining high-quality output. The model understands natural language instructions, interprets dietary restrictions, and generates structured recipes with ingredients, measurements, and step-by-step instructions.

### 🥗 Comprehensive Dietary Support
RecipeGenius supports multiple dietary preferences including vegan, vegetarian, gluten-free, dairy-free, keto, and paleo diets. The AI model considers these restrictions when generating recipes, ensuring that suggested ingredients and cooking methods align with your dietary needs.

### 🌍 Multi-Cuisine Generation
Explore global cuisines from the comfort of your kitchen. RecipeGenius can generate recipes in Italian, Asian, Mexican, Indian, Mediterranean, and American styles, adapting traditional cooking techniques to your available ingredients.

### ⏱️ Time-Conscious Cooking
Set maximum cooking time constraints, and RecipeGenius will generate recipes that fit your schedule. Whether you have 15 minutes or an hour, the AI adapts recipe complexity and cooking methods accordingly.

### 📚 Personal Recipe Library
Every generated recipe is automatically saved to your personal library, where you can rate favorites, organize by cuisine or dietary tags, and revisit successful dishes. The library includes full ingredient lists, detailed instructions, and cooking metadata.

### 🔒 Privacy-First Architecture
All AI processing happens server-side within the application infrastructure. Your ingredient lists, dietary preferences, and generated recipes remain private and are never shared with third-party services.

---

## 🛠️ Technical Architecture

RecipeGenius demonstrates modern full-stack development practices with a focus on type safety, developer experience, and production readiness.

### Frontend Stack
The client application is built with **React 19**, leveraging the latest features including automatic batching and improved concurrent rendering. **TypeScript** provides end-to-end type safety, catching errors at compile time and improving code maintainability. The UI is styled with **Tailwind CSS 4**, using utility-first classes for rapid development and consistent design.

Component architecture follows best practices with **shadcn/ui**, a collection of accessible, customizable components built on Radix UI primitives. This ensures keyboard navigation, screen reader support, and ARIA compliance throughout the application.

### Backend Stack
The server is powered by **Node.js** with **Express 4**, providing a robust HTTP server foundation. API communication uses **tRPC 11**, which eliminates the need for manual API contracts by inferring types directly from server procedures. This means the frontend automatically knows the shape of API responses, reducing bugs and improving developer productivity.

Database operations are handled by **Drizzle ORM**, a lightweight TypeScript ORM that generates SQL migrations and provides type-safe query builders. The schema includes tables for users, recipes, ingredients, and generation history, with relationships managed through foreign keys.

### AI Integration
Recipe generation is powered by **Qwen2.5-0.5B-Instruct**, a state-of-the-art small language model from Alibaba Cloud. The model is loaded via the **Transformers** library from Hugging Face, with **PyTorch** handling tensor operations and inference.

The Python-based generation service communicates with the Node.js backend through child process spawning, accepting JSON input and returning structured recipe data. This architecture keeps the AI model isolated from the main application process, improving stability and allowing independent scaling.

### Authentication & Security
User authentication is handled through **OAuth 2.0**, supporting multiple identity providers. Session management uses secure HTTP-only cookies with CSRF protection. Database credentials and API keys are managed through environment variables, never committed to version control.

### Deployment
The application is containerized with **Docker**, using multi-stage builds to optimize image size. The frontend is built statically and served by the Node.js server, eliminating the need for separate hosting. The Docker image includes both Node.js and Python runtimes, allowing the AI model to run alongside the web server.

Deployment targets **Hugging Face Spaces**, a platform for hosting machine learning applications with automatic HTTPS, custom domains, and persistent storage. The Dockerfile exposes port 7860 (Hugging Face's standard), and the application handles environment variable injection at runtime.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 22+** (for running the application server)
- **Python 3.11+** (for AI model inference)
- **pnpm** (package manager, faster than npm)
- **MySQL or TiDB** (database, can use free tier from PlanetScale or TiDB Cloud)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/sachinjain2000/recipe-genius.git
   cd recipe-genius
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   pip3 install -r requirements.txt
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and OAuth credentials
   ```

4. **Run database migrations**
   ```bash
   pnpm db:push
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

### Docker Deployment

1. **Build the Docker image**
   ```bash
   docker build -t recipe-genius .
   ```

2. **Run the container**
   ```bash
   docker run -p 7860:7860 \
     -e DATABASE_URL="your_database_url" \
     -e JWT_SECRET="your_secret" \
     recipe-genius
   ```

3. **Access the application**
   Navigate to `http://localhost:7860`

---

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| **Total Lines of Code** | 6,000+ |
| **Languages** | TypeScript, Python, SQL |
| **Components** | 50+ React components |
| **API Endpoints** | 15+ tRPC procedures |
| **Database Tables** | 4 (users, recipes, ingredients, generations) |
| **AI Model Size** | 988 MB (Qwen2.5-0.5B) |
| **Average Generation Time** | 10-30 seconds (first run), 5-10 seconds (cached) |
| **Supported Cuisines** | 6 (Italian, Asian, Mexican, Indian, Mediterranean, American) |
| **Dietary Restrictions** | 6 (Vegan, Vegetarian, Gluten-Free, Dairy-Free, Keto, Paleo) |

---

## 🎯 Use Cases & Impact

### Home Cooks
RecipeGenius helps home cooks discover new ways to use ingredients they already have, reducing trips to the grocery store and minimizing food waste. By generating recipes tailored to available ingredients, users can cook more creatively and confidently.

### Meal Planning
For busy professionals and families, RecipeGenius simplifies meal planning by generating weekly recipe ideas based on pantry inventory. Users can specify cooking time constraints to ensure recipes fit their schedules.

### Dietary Restrictions
People with dietary restrictions often struggle to find recipes that meet their needs. RecipeGenius generates compliant recipes for vegan, gluten-free, keto, and other diets, expanding culinary options without compromising health requirements.

### Culinary Education
Aspiring chefs and cooking enthusiasts can use RecipeGenius to explore unfamiliar cuisines and cooking techniques. The AI-generated recipes provide step-by-step guidance, making it easier to learn new skills.

---

## 🧠 About Qwen2.5-0.5B

**Qwen2.5-0.5B-Instruct** is a member of the Qwen2.5 family of large language models developed by Alibaba Cloud. Despite its compact size (500 million parameters), the model demonstrates strong performance on instruction-following tasks, making it ideal for applications like recipe generation.

### Key Characteristics
- **CPU-Optimized**: Runs efficiently on standard CPUs without requiring GPU acceleration
- **Instruction-Tuned**: Fine-tuned specifically for following natural language instructions
- **Structured Output**: Capable of generating well-formatted JSON responses
- **Multilingual**: Supports multiple languages, though primarily trained on English and Chinese
- **Open Source**: Released under a permissive license, allowing commercial use

### Why Qwen2.5 for RecipeGenius?
Traditional large language models like GPT-4 or Claude require expensive API calls or GPU infrastructure, making them impractical for self-hosted applications. Qwen2.5-0.5B strikes a balance between capability and efficiency, providing high-quality recipe generation while running on affordable hardware. This makes RecipeGenius accessible to users without requiring cloud API subscriptions or powerful servers.

---

## 🏗️ Development Highlights

### Type-Safe API with tRPC
RecipeGenius uses tRPC to eliminate the gap between frontend and backend. When a backend procedure is defined, TypeScript automatically infers its input and output types, making them available to the frontend without manual type definitions. This approach catches errors at compile time and provides autocomplete in the IDE, dramatically improving developer experience.

```typescript
// Backend procedure definition
generate: protectedProcedure
  .input(z.object({
    ingredients: z.array(z.string()).min(1),
    cuisine: z.string().optional(),
  }))
  .mutation(async ({ input }) => {
    // TypeScript knows the exact shape of `input`
    return generateRecipe(input);
  })

// Frontend usage
const { mutate } = trpc.recipes.generate.useMutation();
// TypeScript provides autocomplete for `ingredients` and `cuisine`
mutate({ ingredients: ['chicken', 'tomatoes'], cuisine: 'italian' });
```

### Database Schema Design
The database schema is designed for flexibility and performance. Recipes store ingredients as JSON arrays, allowing variable-length ingredient lists without complex join tables. Generation history is tracked separately, enabling analytics on AI performance and user preferences.

```typescript
export const recipes = mysqlTable("recipes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: text("title").notNull(),
  ingredients: json("ingredients").notNull(), // Array of {name, quantity, unit}
  instructions: json("instructions").notNull(), // Array of strings
  cuisine: varchar("cuisine", { length: 50 }),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]),
  rating: int("rating").default(0),
  isFavorite: tinyint("isFavorite").default(0),
  createdAt: timestamp("createdAt").defaultNow(),
});
```

### AI Model Integration Pattern
The Python-based AI service is designed as a standalone script that accepts JSON input and returns JSON output. This architecture allows the model to be swapped or upgraded without changing the Node.js backend. The script handles model loading, tokenization, generation, and response formatting, providing a clean interface for the backend.

```python
def generate_recipe(ingredients, dietary_restrictions, cuisine, difficulty):
    load_model()  # Lazy loading for efficiency
    prompt = build_prompt(ingredients, dietary_restrictions, cuisine, difficulty)
    response = model.generate(prompt, max_tokens=1024)
    recipe_json = extract_json(response)
    return recipe_json
```

---

## 👨‍💻 About the Developer

**Sachin Jain** is a full-stack software engineer with a Master's degree in Computer Science. This project demonstrates expertise in modern web development, AI integration, and production deployment practices.

### Technical Skills Demonstrated
- **Frontend Development**: React 19, TypeScript, Tailwind CSS, responsive design
- **Backend Development**: Node.js, Express, tRPC, RESTful APIs
- **Database Design**: MySQL, Drizzle ORM, schema design, migrations
- **AI/ML Integration**: Python, PyTorch, Transformers, model deployment
- **DevOps**: Docker, multi-stage builds, environment configuration, CI/CD
- **Authentication**: OAuth 2.0, session management, security best practices
- **Cloud Deployment**: Hugging Face Spaces, containerized applications

### Employment Status
🎓 **F1 OPT Status** - No sponsorship required until **July 2028** (3 years)

Currently seeking full-time software engineering opportunities where I can contribute to building impactful products. Open to roles in full-stack development, AI/ML engineering, or backend systems.

### Connect
- **GitHub**: [github.com/sachinjain2000](https://github.com/sachinjain2000)
- **LinkedIn**: Available upon request
- **Email**: Available upon request

---

## 📝 License

This project is licensed under the **MIT License**, which means you are free to use, modify, and distribute the code for personal or commercial purposes. See the [LICENSE](LICENSE) file for full details.

---

## 🙏 Acknowledgments

- **Alibaba Cloud** for developing and open-sourcing the Qwen2.5 model family
- **Hugging Face** for providing the Transformers library and Spaces hosting platform
- **shadcn/ui** for the beautiful, accessible component library
- **Vercel** for developing tRPC and advancing type-safe API development

---

## 🚧 Future Enhancements

While RecipeGenius is fully functional, there are several features planned for future releases:

1. **Image Generation**: Automatically generate food images for recipes using Stable Diffusion or DALL-E
2. **Nutritional Information**: Calculate calories, macros, and nutritional values for generated recipes
3. **Shopping List Export**: Generate shopping lists for missing ingredients with one click
4. **Recipe Sharing**: Allow users to share their favorite recipes with friends via unique links
5. **Voice Input**: Add ingredients using voice commands for hands-free cooking
6. **Meal Planning Calendar**: Integrate a calendar view for planning weekly meals
7. **Community Features**: Enable users to rate and comment on recipes shared by others

---

## 📞 Questions or Feedback?

If you have questions about the project, want to report a bug, or have suggestions for improvements, please open an issue on GitHub or reach out directly. I'm always happy to discuss technical decisions, architecture choices, or potential collaborations.

**Built with ❤️ by Sachin Jain**
