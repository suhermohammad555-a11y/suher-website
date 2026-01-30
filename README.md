# Suher Mo - HR Mentor Website

This is a Next.js 15+ project with Tailwind CSS, built for Suher Mo, HR Mentor.

## Prerequisites

You need to have **Node.js** installed on your computer. If you don't have it, download and install it from [nodejs.org](https://nodejs.org/).

## Getting Started

1.  Open your terminal in this folder.
2.  Install dependencies:

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  Run the development server:

    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `src/app`: Contains the pages (Home, About, Contact) and the root layout.
-   `src/components`: Reusable components like Header, Footer, TopBanner.
-   `src/app/globals.css`: Global styles and Tailwind directives.
-   `tailwind.config.ts`: Tailwind configuration with custom colors (Primary Blue, Secondary Pink/Fuchsia).

## Customization

You can edit the `tailwind.config.ts` file to change the color scheme.
You can edit the content in `src/app/page.tsx`, `src/app/about/page.tsx`, and `src/app/contact/page.tsx`.
