# EDS Layout Generator

A personal Editorial Design System web app for generating reusable layout rules, prompts, and templates for brand design.

## Project Purpose

EDS Layout Generator is an internal design decision-support tool for brand designers.

It helps generate reusable editorial layout systems for:

- Brand Playbook
- Brand Guideline
- Portfolio
- Shopify Website
- Packaging Presentation
- Presentation
- Editorial Design
- Social Media Layout

The goal is not to replace Figma, Canva, or other AI layout tools.

The goal is to build a personal Editorial Layout Generator based on a consistent design system.

## Core Design Direction

The product should follow:

- Swiss Style
- Minimal editorial layout
- Large whitespace
- Clear hierarchy
- Stable grid structure
- Quiet premium visual language
- International brand sensibility

Reference feeling:

- Apple
- Aesop
- COS
- Rhode
- Typology

Avoid:

- Playful SaaS dashboard style
- Gradients
- Overly colorful UI
- Decorative icons
- Heavy shadows
- Generic AI-tool appearance

## Core Modules

### 01 Grid System

Generate recommended grid rules based on page type and canvas size.

Includes:

- Column count
- Margin
- Gutter
- Content width
- Image-text ratio
- Responsive structure

### 02 Typography System

Generate typography hierarchy.

Includes:

- H1
- H2
- H3
- Body
- Caption
- Label
- Line height
- Letter spacing

### 03 Whitespace System

Generate spacing rules.

Includes:

- Page margin
- Section padding
- Title-body spacing
- Image-caption spacing
- Module spacing
- Information density

### 04 Editorial Layout Templates

Generate page layout patterns.

Includes:

- Statement Page
- Image Hero Page
- Split Page
- Spec Page
- Gallery Page
- Product Benefit Page
- Website Section
- Packaging Presentation Page

### 05 Image System

Generate image ratio and crop rules.

Includes:

- Hero image ratio
- Product image ratio
- Portrait crop
- Detail crop
- Mood image crop
- Website banner ratio
- Social media ratio

### 06 Components Library

Store reusable editorial components.

Includes:

- Section Header
- Caption Block
- Product Card
- Quote Block
- Numbered List
- Feature Grid
- Image Caption
- Before / After Module
- Color Swatch
- Typography Spec Block
- Packaging Spec Block

### 07 Layout Generator

The main tool.

Input:

- Page Type
- Canvas Size
- Content Density
- Image Quantity
- Image Role
- Brand Tone
- Output Target

Output:

- Recommended Grid
- Typography Scale
- Whitespace Rules
- Image-text Ratio
- Layout Pattern
- Layout Principle
- AI Prompt

### 08 Case Studies

A future module for analyzing international editorial design examples.

### 09 AI Workflow

Generate prompts for:

- Figma
- Canva
- Lovart
- Codex
- Shopify

### 10 Design Decision System

A decision system that reduces layout uncertainty and avoids redesigning every page from scratch.

## MVP Scope

The first version should include:

- Home page
- Layout Generator page
- Generated Result panel
- Prompt Output panel
- Template Library
- Rule Library
- Local JSON rule engine
- Local Storage template saving

No backend is required for the MVP.

## Recommended Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Local JSON files
- Local Storage
- Vercel deployment

## Main User Flow

1. User opens the app.
2. User selects a page type.
3. User selects canvas size.
4. User defines content density.
5. User selects image quantity and image role.
6. User selects brand tone.
7. User selects output target.
8. App generates layout rules and AI prompt.
9. User saves the result as a reusable template.

## Output Targets

The app should generate prompts for:

- Figma
- Canva
- Lovart
- Codex
- Shopify

If the output target is Codex, the prompt should be written as a development instruction for building the selected layout in Next.js and Tailwind CSS.

## Visual UI Direction

The interface should feel like a professional editorial design tool.

Use:

- Warm off-white background
- Black and dark gray typography
- Thin divider lines
- Large whitespace
- Clean forms
- Minimal cards
- Swiss grid layout

Avoid:

- Bright colors
- Gradients
- Rounded playful SaaS cards
- Heavy shadows
- Cute icons
- Decorative UI elements

## Long-term Goal

The final goal is to build a personal Editorial Layout Operating System.

It should allow the designer to generate layout decisions from a reusable system instead of rethinking every page manually.
