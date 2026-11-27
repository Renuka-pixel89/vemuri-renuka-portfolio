import { Code2, Server, Database, Layout, Wrench, Brain } from 'lucide-react'

export const skillGroups = [
  { title: 'Languages', icon: Code2, items: ['Java', 'SQL'] },
  { title: 'Backend', icon: Server, items: ['Spring Boot', 'REST APIs'] },
  { title: 'Database', icon: Database, items: ['MySQL'] },
  { title: 'Developer Tools', icon: Wrench, items: ['IntelliJ IDEA', 'Postman', 'Git', 'GitHub', 'Maven'] },
  { title: 'Core Concepts', icon: Brain, items: ['Object-Oriented Programming', 'Collections Framework', 'Exception Handling', 'JDBC', 'Dependency Injection', 'Inversion of Control', 'CRUD Operations', 'Database Relationships'] },
]

export type Project = {
  id: string; name: string; tagline: string; stack: string[]; overview: string
  problem?: string; solution?: string; features: string[]
  layers: { name: string; note: string }[]
  flow: { step: string; detail: string }[]
  entities: { name: string; fields: string[] }[]; relations: string[]
  notesTitle: string; notes: string[]; caveat?: string
  repo: string; demo: string
}

export const projects: Project[] = [
  {
    id: 'helpdesk', name: 'HelpDeskAI / SupportIQ', tagline: 'AI-Assisted Customer Support Ticket Management Platform.',
    stack: ['Java 17', 'Spring Boot', 'MySQL', 'React', 'REST APIs', 'BCrypt'],
    overview: 'A support platform where customers raise tickets, agents work on them and admins oversee the system, backed by a Spring Boot REST API and a MySQL database with a React front end.',
    problem: 'Support requests scattered across channels are hard to track, assign and close, and unauthenticated access puts customer data at risk.',
    solution: 'A role-based ticketing backend with tracked ticket statuses, authentication and authorization, and BCrypt-hashed passwords behind a clean REST API.',
    features: ['Customer, Agent and Admin roles', 'Ticket management', 'Ticket status tracking', 'Authentication and authorization', 'Password hashing using BCrypt', 'REST API architecture'],
    layers: [{ name: 'React UI', note: 'Customer, agent and admin screens' }, { name: 'REST Controllers', note: 'HTTP endpoints, request validation' }, { name: 'Service Layer', note: 'Ticket and user business logic, role checks' }, { name: 'Data Access', note: 'Persistence of users and tickets' }, { name: 'MySQL', note: 'Relational storage' }],
    flow: [{ step: 'Login', detail: 'Credentials are verified against the BCrypt-hashed password.' }, { step: 'Authorize', detail: 'The user\'s role (Customer / Agent / Admin) decides what they can do.' }, { step: 'Create / update ticket', detail: 'The REST endpoint passes the request to the service layer.' }, { step: 'Persist', detail: 'Ticket data and status are stored in MySQL.' }, { step: 'Respond', detail: 'The updated ticket is returned as JSON to the React client.' }],
    entities: [{ name: 'User', fields: ['id', 'name', 'email', 'password (BCrypt)', 'role'] }, { name: 'Ticket', fields: ['id', 'title', 'description', 'status', 'created by (user)'] }],
    relations: ['One User (customer) can raise many Tickets.', 'Each Ticket has a status that moves through its lifecycle.'],
    notesTitle: 'Key technical implementations', notes: ['Role-based access for three user types.', 'Passwords are never stored in plain text: BCrypt hashing.', 'Status tracking for the ticket lifecycle.', 'Layered Spring Boot structure with REST endpoints.'],
    caveat: 'About "AI": no AI model or AI API is integrated yet. "AI-assisted" describes the product concept and a future direction (for example ticket categorisation), not working functionality.',
    repo: 'https://github.com/Renuka-pixel89/helpdesk-ai', demo: '',
  },
  {
    id: 'events', name: 'Event Ticket Booking System', tagline: 'A Backend-Driven Event Management and Booking Platform.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    overview: 'An Event Booking System built using Java, Spring Boot and MySQL to manage events and booking operations. It demonstrates backend application development, RESTful API design, structured application architecture and database integration.',
    features: ['Event listings management', 'Ticket booking management', 'REST endpoints for event operations and the booking workflow', 'Event and booking records modelled in MySQL and queried with SQL', 'Encapsulation and abstraction applied for reusable application logic'],
    layers: [{ name: 'Client / Postman', note: 'Sends REST requests' }, { name: 'REST Controllers', note: 'Event and booking endpoints' }, { name: 'Service Layer', note: 'Booking workflow logic' }, { name: 'Data Access', note: 'SQL queries' }, { name: 'MySQL', note: 'Event and booking tables' }],
    flow: [{ step: 'Browse events', detail: 'GET request returns event listings.' }, { step: 'Book', detail: 'POST request starts the booking workflow.' }, { step: 'Validate & process', detail: 'Service layer applies the booking logic.' }, { step: 'Store', detail: 'The booking record is saved in MySQL.' }, { step: 'Confirm', detail: 'A JSON response goes back to the caller.' }],
    entities: [{ name: 'Event', fields: ['id', 'name', 'details'] }, { name: 'Booking', fields: ['id', 'event (reference)', 'booking details'] }],
    relations: ['One Event can have many Bookings.'],
    notesTitle: 'Design focus', notes: ['Modelling events and bookings as related database records.', 'Separating controller, service and data access code.', 'Using encapsulation and abstraction for reusable logic.'],
    repo: 'https://github.com/Renuka-pixel89/event-ticket-booking-system', demo: '',
  },
]

export const workflow = [
  { t: 'Understand requirements', d: 'Clarify what the system must do and who uses it before writing code.' },
  { t: 'Design backend architecture', d: 'Split controller, service and data layers so each has one responsibility.' },
  { t: 'Develop REST APIs', d: 'Build clear CRUD endpoints with consistent request and response shapes.' },
  { t: 'Structure database relationships', d: 'Model entities and their relationships in MySQL and query with SQL.' },
  { t: 'Debug and handle exceptions', d: 'Trace issues methodically and handle failure cases deliberately.' },
  { t: 'Write maintainable code', d: 'Apply OOP principles so the code stays readable and reusable.' },
  { t: 'Test functionality', d: 'Verify endpoints (for example with Postman) and fix what breaks.' },
]

export const certificates = [
  {
    id: 'hr-java-basic', title: 'Java (Basic)', org: 'HackerRank', credential: 'Certificate of Accomplishment – Java (Basic)',
    date: '27 Nov 2026', credentialId: 'F54709E97C0D',
    image: '/certificates/hackerrank-java-basic.png', pdf: '/certificates/hackerrank-java-basic.pdf', verifyUrl: '',
  },
]

