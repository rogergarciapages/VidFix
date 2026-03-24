# VidFix | Deterministic Video Generation SaaS

![VidFix Banner](C:\Users\a867985\.gemini\antigravity\brain\cacfe662-a2de-4326-8137-a7d967c7abf2\vidfix_banner_1774331162878.png)

### Generate marketing videos in seconds with deterministic precision.

VidFix is a state-of-the-art AI Video Generator designed for the modern web. It allows marketing teams, developers, and creators to transform images and short copy into high-quality marketing videos using an automated processing pipeline.

## 🚀 Key Features

- **Multi-Step Project Wizard**: A guided experience to define your video's goal, assets, and branding.
- **Deterministic Engine**: Built-in video processing logic that ensures consistent, high-standard output every time.
- **Premium Dashboard**: Manage projects, track generation progress, and view analytics in a sleek, glassmorphic UI.
- **Magic-Link Authentication**: Frictionless login for a seamless user onboarding experience.
- **Stripe-Powered SaaS**: Integrated subscription management, seat-based billing, and credit-based video generation.
- **Advanced Processing**: Powered by FFmpeg for low-level video manipulation and optimization.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [Prisma](https://www.prisma.io/) with **PostgreSQL**
- **Authentication**: Magic link via **NextAuth.js**
- **Video Engine**: [FFmpeg](https://ffmpeg.org/) (via `fluent-ffmpeg`)
- **Payments**: [Stripe](https://stripe.com/)

## 📦 Getting Started

### Prerequisites

- Node.js 20.9.0 or higher
- PostgreSQL database
- FFmpeg installed on your system
- Stripe account (for billing)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/vidfix.git
   cd vidfix
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

4. Initialize the database:
   ```bash
   npx prisma db push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛣️ Roadmap

- [ ] AI-assisted script generation
- [ ] Direct export to social media platforms
- [ ] Team collaboration workspaces
- [ ] Stock library integration (Pexels/Unsplash)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by the VidFix Team.
