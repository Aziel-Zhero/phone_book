# **App Name**: Unimed Contacts

## Core Features:

- Contact Node Creation: Create and position contact nodes on the React Flow canvas, each representing a contact from the existing system.
- Dynamic Connection Handling: Implement dynamic connections between contact nodes using React Flow, visualizing relationships. Ensure these connections are stylable via tailwindcss.
- GSAP Enhanced Animations: Animate the React Flow graph with GSAP for fluid node transitions and connection reveals. Implement loading states and asynchronous rendering of node and relationship data with an ai powered 'tool' for deciding on optimal transitions.
- Shadcn UI Components: Utilize Shadcn UI for pre-built, accessible UI components, such as modals, buttons, and forms, adhering to accessibility standards and customizing styles with Tailwind CSS.
- Contact Importer: Parse provided `lista_telefonica` data and prepare contact data for the contact node creation step.

## Style Guidelines:

- Primary color: Unimed green (#007A33) to reflect the Unimed brand identity from the provided project.
- Background color: Light green (#F0FAF4), a very light tint of the primary, providing a soft backdrop for the contact graph.
- Accent color: A slightly darker shade of Unimed green (#00521F), creating contrast for interactive elements and call-to-actions.
- Font: 'Inter', a sans-serif font providing a modern, neutral, and readable experience for both UI elements and longer content sections.
- Use clean, minimalist icons sourced from libraries like 'Lucide React' to represent contact types, actions, and relationships.
- Employ a flexible layout using Tailwind CSS grid and flexbox to accommodate various screen sizes and ensure optimal content spacing.
- Incorporate subtle animations using GSAP for transitions, interactions, and feedback, enhancing user experience without overwhelming the interface. Examples are modal transitions, node expansions on click, and connection highlights.