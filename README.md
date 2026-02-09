🚀 Mini LMS - Admin Portal
Isang modernong Learning Management System dashboard na binuo gamit ang Nuxt 3 para sa Frontend at Strapi 5 para sa Headless CMS.

🛠️ Tech Stack
Frontend: Nuxt 3 (Vue.js Framework)

UI Library: Vuetify 3 (Material Design)

Backend: Strapi 5 Production API

Database: PostgreSQL

Icons: Material Design Icons (MDI)

📋 System Features
1. Core Dashboard
Isang high-level overview ng system health at activities.

Metric Cards: Real-time count ng Total Courses, Total Students, at Active Enrollments.

Recent Activity Log: Listahan ng mga huling ganap sa system (e.g., New Student Profile, Security Sync).

System Status: Database health indicator na direktang konektado sa Strapi 5 API.

2. Curriculum Management
Dito mo mako-control ang academic offerings ng school.

Course Inventory: Table view ng lahat ng subjects/courses na may Code at Title.

Dynamic Descriptions: Flexible na curriculum summary (supported ang Strapi Rich Text Blocks).

CRUD Operations: Madaling mag-Add, Edit, o Delete ng courses.

3. Authentication & Security
Admin Portal Access: Secure login page gamit ang Strapi Local Auth.

JWT Protection: Naka-save ang access tokens sa cookies para sa secure na session management.

Role-Based Access: Restricted ang dashboard para sa mga "Authenticated" admins lamang.

⚙️ Quick Start (Developer Guide)
1. Setup Dependencies
Siguraduhing naka-install ang mga sumusunod:

Bash
# Gamit ang npm
npm install

# O gamit ang pnpm / yarn
pnpm install
yarn install
2. Environment Variables (.env)
Gumawa ng .env file sa root folder at ilagay ang API base URL ng Strapi niyo:

Code snippet
STRAPI_API_URL=http://localhost:1337/api
3. Run Development Server
Simulan ang app sa http://localhost:3000:

Bash
npm run dev
📸 System Previews
🛡️ Maintenance
Database Cleanup: Automated pruning ng mga stale enrollment logs tuwing 5 oras.

Security Sync: Regular na refresh ng Strapi permission tokens para sa api-security.