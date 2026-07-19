# Refined Terminal Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the portfolio to the approved "Refined Terminal" design — GitHub-dark canvas with blueprint grid, split hero with a terminal window, single green accent, matured cards — per the spec at `docs/superpowers/specs/2026-07-18-refined-terminal-redesign-design.md`.

**Architecture:** Pure visual-layer change. A new `src/theme/terminal.ts` exports the palette/font constants (single source of truth); every component imports from it. `MatrixBackground`, `About`, and `Resume` components are deleted; all other components are restyled in place. Data files gain `bullets` (experience) and `metric` (projects) fields.

**Tech Stack:** Next.js 15 (static export), Chakra UI v3 style props, plain CSS keyframes in `styles/globals.css`. No new dependencies.

**Verification model:** This repo has no test harness and the change is styling-only (the project's own testing rules exclude CSS/styling from testing). Every task gates on `npx tsc --noEmit`; the final task gates on `npm run build` plus a manual visual check. Read the spec before starting.

---

## Chunk 1: Foundation & Hero

### Task 1: Theme constants

**Files:**
- Create: `src/theme/terminal.ts`

- [ ] **Step 1: Create the palette module**

```typescript
export const terminal = {
  canvas: "#0d1117",
  surface: "#161b22",
  terminalBody: "#010409",
  border: "#30363d",
  divider: "#21262d",
  textPrimary: "#e6edf3",
  textSecondary: "#8b949e",
  textTertiary: "#6e7681",
  accent: "#3fb950",
  trafficRed: "#f85149",
  trafficYellow: "#d29922",
} as const;

export const MONO_FONT =
  'ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, monospace';
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no output (success)

- [ ] **Step 3: Commit**

```bash
git add src/theme/terminal.ts
git commit -m "feat: add terminal theme palette constants"
```

### Task 2: Background — grid CSS in, Matrix rain out

**Files:**
- Modify: `styles/globals.css` (full replace)
- Modify: `pages/_app.tsx`
- Delete: `src/components/MatrixBackground.tsx`

- [ ] **Step 1: Replace `styles/globals.css` entirely with:**

```css
@keyframes fadeSlideUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes blink {
  0%, 49% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0;
  }
}

html {
  background: #0d1117;
}

body {
  margin: 0;
  padding: 0;
  background-color: #0d1117;
  background-image:
    linear-gradient(rgba(22, 27, 34, 0.55) 1px, transparent 1px),
    linear-gradient(90deg, rgba(22, 27, 34, 0.55) 1px, transparent 1px);
  background-size: 32px 32px;
}
```

Notes: `fadeSlideLeft`, `fadeSlideRight`, and `fadeIn` are intentionally dropped (nothing will reference them after this plan); the old `background: transparent !important` on `body` must go — the grid IS the background now.

- [ ] **Step 2: Update `pages/_app.tsx`** — remove the `MatrixBackground` import and mount; keep `Theme` with `bg="transparent"` so the body grid shows through:

```tsx
import React from 'react';
import { AppProps } from 'next/app';
import { Provider } from '../src/components/ui/provider';
import { Theme } from '@chakra-ui/react';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider>
      <Theme appearance='dark' bg="transparent">
        <Component {...pageProps} />
      </Theme>
    </Provider>
  );
}

export default MyApp;
```

- [ ] **Step 3: Delete the component**

Run: `rm src/components/MatrixBackground.tsx`

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit` — expected: clean.
Run: `grep -rn "MatrixBackground" src pages` — expected: no matches.

- [ ] **Step 5: Commit**

```bash
git add -A styles/globals.css pages/_app.tsx src/components/MatrixBackground.tsx
git commit -m "feat: replace matrix rain with static blueprint grid background"
```

### Task 3: Time component — clock only

**Files:**
- Modify: `src/components/Time.tsx` (full replace)

- [ ] **Step 1: Replace `src/components/Time.tsx` with a mono clock suitable for the terminal title bar.** The personality-message logic is removed per spec. Initial state is `null` and the clock only renders after mount — with static export, rendering `new Date()` during SSG causes a hydration mismatch:

```tsx
import React, { useState, useEffect } from "react";
import { Text } from "@chakra-ui/react";
import { terminal, MONO_FONT } from "../theme/terminal";

const TimeComponent = () => {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Text fontFamily={MONO_FONT} fontSize="xs" color={terminal.textSecondary}>
      {time
        ? `${time.toLocaleTimeString("en-US", {
            timeZone: "America/New_York",
            hour: "numeric",
            minute: "numeric",
          })} EST`
        : ""}
    </Text>
  );
};

export default TimeComponent;
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit` — expected: clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/Time.tsx
git commit -m "refactor: reduce Time component to mono clock for terminal title bar"
```

### Task 4: Split hero with terminal window

**Files:**
- Modify: `src/components/Header.tsx` (full replace)

- [ ] **Step 1: Replace `src/components/Header.tsx` with the split hero.** Left: kicker, name, title, pill links (note the email fix to `ramialhussein98@gmail.com`). Right: terminal window with traffic lights, clock in title bar, `$ whoami --now` output, blinking cursor:

```tsx
import React from "react";
import { Box, Flex, Text, Link } from "@chakra-ui/react";
import TimeComponent from "./Time";
import { terminal, MONO_FONT } from "../theme/terminal";

const CURRENT_FOCUS = [
  { label: "Apple Card × Chase SMS credential", metric: "250K txn/day" },
  { label: "FIDO tap-a-card", metric: "3.5M+ customers" },
  { label: "AWS Bedrock intent classification", metric: "" },
];

const HERO_LINKS = [
  { label: "github", href: "https://github.com/Alhusseinr", accent: false },
  { label: "linkedin", href: "https://www.linkedin.com/in/rami-alhussein/", accent: false },
  { label: "email", href: "mailto:ramialhussein98@gmail.com", accent: false },
  { label: "resume ↓", href: "./files/Resume.pdf", accent: true },
];

const Header = () => {
  return (
    <Box as="header" pt={{ base: 12, md: 20 }} pb={{ base: 8, md: 12 }}>
      <Flex
        maxW="1000px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        gap={{ base: 8, md: 12 }}
        direction={{ base: "column", md: "row" }}
        align="center"
        opacity={0}
        animation="fadeSlideUp 0.6s ease-out 0.1s forwards"
      >
        <Box flex="1">
          <Text
            fontFamily={MONO_FONT}
            fontSize="xs"
            color={terminal.accent}
            letterSpacing="1px"
          >
            jersey city, nj · 6+ yrs
          </Text>
          <Text
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            color={terminal.textPrimary}
            mt={2}
          >
            Rami Alhussein
          </Text>
          <Text fontSize="md" color={terminal.textSecondary} mt={2} maxW="420px">
            Senior Software Engineer — authentication platforms at JPMorgan Chase
          </Text>
          <Flex gap={3} mt={6} wrap="wrap">
            {HERO_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                fontFamily={MONO_FONT}
                fontSize="xs"
                px={4}
                py={2}
                borderRadius="6px"
                border="1px solid"
                borderColor={link.accent ? terminal.accent : terminal.border}
                color={link.accent ? terminal.accent : terminal.textPrimary}
                _hover={{
                  borderColor: terminal.accent,
                  color: terminal.accent,
                  textDecoration: "none",
                }}
                transition="all 0.2s"
              >
                {link.label}
              </Link>
            ))}
          </Flex>
        </Box>

        <Box
          flex="1"
          w="100%"
          border="1px solid"
          borderColor={terminal.border}
          borderRadius="8px"
          bg={terminal.terminalBody}
          overflow="hidden"
        >
          <Flex bg={terminal.surface} px={3} py={2} align="center" gap={2}>
            <Box w="10px" h="10px" borderRadius="full" bg={terminal.trafficRed} />
            <Box w="10px" h="10px" borderRadius="full" bg={terminal.trafficYellow} />
            <Box w="10px" h="10px" borderRadius="full" bg={terminal.accent} />
            <Text
              fontFamily={MONO_FONT}
              fontSize="xs"
              color={terminal.textSecondary}
              ml={2}
            >
              rami@chase ~
            </Text>
            <Box ml="auto">
              <TimeComponent />
            </Box>
          </Flex>
          <Box p={4} fontFamily={MONO_FONT} fontSize="sm" lineHeight="1.9">
            <Text color={terminal.accent}>$ whoami --now</Text>
            {CURRENT_FOCUS.map((item) => (
              <Text key={item.label} color={terminal.textPrimary}>
                {"→ "}
                {item.label}
                {item.metric && (
                  <Text as="span" color={terminal.textSecondary}>
                    {"  "}{item.metric}
                  </Text>
                )}
              </Text>
            ))}
            <Text color={terminal.accent}>
              ${" "}
              <Box
                as="span"
                display="inline-block"
                w="8px"
                h="14px"
                bg={terminal.accent}
                verticalAlign="middle"
                animation="blink 1.2s step-end infinite"
              />
            </Text>
          </Box>
        </Box>
      </Flex>
    </Box>
  );
};

export default Header;
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit` — expected: clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/Header.tsx
git commit -m "feat: rebuild hero as split layout with terminal window"
```

### Task 5: Remove About and Resume from the page

**Files:**
- Modify: `pages/index.tsx` (full replace)
- Delete: `src/components/About.tsx`
- Delete: `src/components/Resume.tsx`

- [ ] **Step 1: Replace `pages/index.tsx`:**

```tsx
import React from 'react';
import { Box } from '@chakra-ui/react';
import Header from '../src/components/Header';
import Experience from '../src/components/Experience';
import Projects from '../src/components/Projects';
import Footer from '../src/components/Footer';

const HomePage = () => {
  return (
    <Box bg="transparent" minH="100vh">
      <Header />
      <Experience />
      <Projects />
      <Footer />
    </Box>
  );
};

export default HomePage;
```

- [ ] **Step 2: Delete the components and the dead files that import them**

Run: `rm src/components/About.tsx src/components/Resume.tsx src/app.tsx src/index.tsx`

`src/app.tsx` and `src/index.tsx` are dead CRA-era files not referenced by any page, but `tsconfig.json` includes `src/`, so `tsc` WILL error on `src/app.tsx`'s imports of the deleted components — they must go in the same step. `src/components/Contact.tsx` compiles standalone and stays (out of scope).

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit` — expected: clean.
Caveat for this and later tasks: `tsconfig.json` `include` covers `src/` only, NOT `pages/` — errors in `pages/*.tsx` surface at `npm run build` (Task 10), not at `tsc`.
Run: `grep -rn "About\|components/Resume" pages src/components` — expected: no imports of the deleted components.

- [ ] **Step 4: Commit**

```bash
git add -A pages/index.tsx src
git commit -m "refactor: fold About into hero and drop empty Resume component"
```

---

## Chunk 2: Sections, Pages, Footer

### Task 6: Experience — bullets data + restyle

**Files:**
- Modify: `src/data/ExperienceData.ts` (full replace)
- Modify: `src/components/Experience.tsx` (full replace)

- [ ] **Step 1: Replace `src/data/ExperienceData.ts`** — `description` becomes `bullets: string[]` for roles (education keeps its one-line `description`):

```typescript
export interface TimelineEntry {
  title: string;
  company: string;
  location: string;
  date: string;
  bullets: string[];
}

export interface EducationEntry {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string;
}

export const timelineData: TimelineEntry[] = [
  {
    title: "Senior Associate Software Engineer",
    company: "JP Morgan Chase",
    location: "Jersey City, NJ",
    date: "January 2025 – present",
    bullets: [
      "Leading end-to-end delivery of the Apple Card × Chase two-way SMS credential — 250K transactions/day, across 4 teams",
      "Rolled out tap-a-card FIDO authentication to 3.5M+ customers",
      "Shipped the platform's first AI capability: AWS Bedrock intent classification inside the auth gateway",
      "Built an LLM-powered log-analysis tool that cut debugging time by 75%+",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "JP Morgan Chase",
    location: "Jersey City, NJ",
    date: "October 2021 – December 2024",
    bullets: [
      "Migrated IBM MQ to Apache Kafka across a pipeline managing 1M+ daily events",
      "Deconstructed a monolithic application into microservices — 50% fewer production incidents",
      "Upgraded the call-center authentication API from Spring to Spring Boot, +25% performance",
      "Strengthened authentication workflows, reducing fraud incidents by 65%",
    ],
  },
  {
    title: "Junior Software Developer",
    company: "Rapid Filing Services LLC",
    location: "New York, NY",
    date: "March 2018 – February 2020",
    bullets: [
      "Designed an internal software tool that improved team efficiency by 30%",
      "Scripted hashing of all clear-text stored data, reducing vulnerabilities by 50%",
      "Deployed annual tax-bracket and compliance updates across six web apps",
    ],
  },
];

export const educationData: EducationEntry[] = [
  {
    title: "Bachelors Degree of Science in Computer Science",
    company: "Montclair State University",
    location: "Montclair, NJ",
    date: "August 2016 – May 2021",
    description: "AWS Certified Cloud Practitioner (2023-2026)",
  },
];
```

- [ ] **Step 2: Replace `src/components/Experience.tsx`.** Mono green `## EXPERIENCE` / `## EDUCATION` labels, neutral cards, green mono dates, bullet lists. The `Array.isArray` branch is gone:

```tsx
import React from "react";
import { Box, Text, Flex } from "@chakra-ui/react";
import { timelineData, educationData } from "../data/ExperienceData";
import { terminal, MONO_FONT } from "../theme/terminal";

const SectionLabel = ({ children }: { children: string }) => (
  <Text
    fontFamily={MONO_FONT}
    fontSize="sm"
    color={terminal.accent}
    letterSpacing="2px"
    mb={6}
  >
    {children}
  </Text>
);

const Experience = () => {
  return (
    <Box maxW="1000px" mx="auto" px={{ base: 4, md: 8 }} pb={10}>
      <Box opacity={0} animation="fadeSlideUp 0.6s ease-out 0.2s forwards">
        <SectionLabel>## EXPERIENCE</SectionLabel>
        {timelineData.map((item) => (
          <Box
            key={`${item.title}-${item.date}`}
            mb={6}
            p={6}
            borderRadius="8px"
            border="1px solid"
            borderColor={terminal.border}
            bg={terminal.canvas}
            _hover={{ borderColor: terminal.accent }}
            transition="border-color 0.2s"
          >
            <Flex
              justify="space-between"
              direction={{ base: "column", md: "row" }}
              mb={2}
              gap={1}
            >
              <Text fontSize="lg" fontWeight="600" color={terminal.textPrimary}>
                {item.title}
              </Text>
              <Text
                fontFamily={MONO_FONT}
                fontSize="xs"
                color={terminal.accent}
                alignSelf={{ base: "flex-start", md: "center" }}
              >
                {item.date}
              </Text>
            </Flex>
            <Text fontSize="sm" color={terminal.textSecondary} mb={4}>
              {item.company} · {item.location}
            </Text>
            {item.bullets.map((bullet) => (
              <Text
                key={bullet}
                fontSize="sm"
                color={terminal.textSecondary}
                mb={2}
                pl={4}
                position="relative"
                _before={{
                  content: '"→"',
                  color: terminal.accent,
                  position: "absolute",
                  left: 0,
                  fontFamily: MONO_FONT,
                }}
              >
                {bullet}
              </Text>
            ))}
          </Box>
        ))}
      </Box>

      <Box mt={10} opacity={0} animation="fadeSlideUp 0.6s ease-out 0.3s forwards">
        <SectionLabel>## EDUCATION</SectionLabel>
        {educationData.map((item) => (
          <Box
            key={`${item.title}-${item.date}`}
            p={6}
            borderRadius="8px"
            border="1px solid"
            borderColor={terminal.border}
            bg={terminal.canvas}
            _hover={{ borderColor: terminal.accent }}
            transition="border-color 0.2s"
          >
            <Flex
              justify="space-between"
              direction={{ base: "column", md: "row" }}
              mb={2}
              gap={1}
            >
              <Text fontSize="lg" fontWeight="600" color={terminal.textPrimary}>
                {item.title}
              </Text>
              <Text
                fontFamily={MONO_FONT}
                fontSize="xs"
                color={terminal.accent}
                alignSelf={{ base: "flex-start", md: "center" }}
              >
                {item.date}
              </Text>
            </Flex>
            <Text fontSize="sm" color={terminal.textSecondary} mb={2}>
              {item.company} · {item.location}
            </Text>
            <Text fontSize="sm" color={terminal.textSecondary}>
              {item.description}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Experience;
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit` — expected: clean.

- [ ] **Step 4: Commit**

```bash
git add src/data/ExperienceData.ts src/components/Experience.tsx
git commit -m "feat: restyle experience with bullets and terminal palette"
```

### Task 7: Projects data + featured cards restyle

**Files:**
- Modify: `src/data/ProjectsData.ts` (add `metric` field only)
- Modify: `src/components/Projects.tsx` (full replace)

- [ ] **Step 1: In `src/data/ProjectsData.ts`,** add `metric?: string;` to the `Project` interface (after `description`), and add a `metric` to each entry:

| id | metric |
| --- | --- |
| `apple-card-sms-credential` | `"250K txn/day"` |
| `fido-tap-a-card` | `"3.5M+ customers"` |
| `ai-intent-classification` | `"first AI on platform"` |
| `llm-log-analysis` | `"-75% triage time"` |
| `otp-vendor-migration` | `"-65% fraud"` |
| `kafka-microservices-migration` | `"1M+ events/day"` |
| `call-center-api` | `"+25% performance"` |
| `portfolio-website` | (omit — no metric) |

All other fields and the `featured` flags stay exactly as they are.

- [ ] **Step 2: Replace `src/components/Projects.tsx`:**

```tsx
import React from "react";
import { Box, Text, Flex, Link } from "@chakra-ui/react";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { featuredProjects, Project } from "../data/ProjectsData";
import { useRouter } from "next/router";
import { terminal, MONO_FONT } from "../theme/terminal";

export const TechChip = ({ label }: { label: string }) => (
  <Text
    fontFamily={MONO_FONT}
    fontSize="xs"
    color={terminal.textSecondary}
    border="1px solid"
    borderColor={terminal.border}
    borderRadius="4px"
    px={2}
    py={0.5}
  >
    {label.toLowerCase()}
  </Text>
);

export const ProjectCard = ({ project }: { project: Project }) => (
  <Box
    p={6}
    borderRadius="8px"
    border="1px solid"
    borderColor={terminal.border}
    borderLeft="2px solid"
    borderLeftColor={terminal.accent}
    bg={terminal.canvas}
    _hover={{ borderColor: terminal.accent }}
    transition="border-color 0.2s"
    height="100%"
    display="flex"
    flexDirection="column"
  >
    <Flex justify="space-between" align="flex-start" gap={3} mb={2}>
      <Text fontSize="lg" fontWeight="600" color={terminal.textPrimary}>
        {project.title}
      </Text>
      {project.metric && (
        <Text
          fontFamily={MONO_FONT}
          fontSize="xs"
          color={terminal.accent}
          whiteSpace="nowrap"
          mt={1}
        >
          {project.metric}
        </Text>
      )}
    </Flex>
    <Text fontSize="sm" color={terminal.textSecondary} mb={4} flex="1">
      {project.description}
    </Text>
    <Flex wrap="wrap" gap={2} mb={4}>
      {project.techStack.map((tech) => (
        <TechChip key={tech} label={tech} />
      ))}
    </Flex>
    <Flex gap={4} align="center">
      {project.liveUrl && (
        <Link
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          color={terminal.textSecondary}
          _hover={{ color: terminal.accent }}
          fontSize="sm"
          display="flex"
          alignItems="center"
          gap={2}
        >
          <FaExternalLinkAlt size="14" /> demo
        </Link>
      )}
      {project.githubUrl && (
        <Link
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          color={terminal.textSecondary}
          _hover={{ color: terminal.accent }}
          fontSize="sm"
          display="flex"
          alignItems="center"
          gap={2}
        >
          <FaGithub size="14" /> code
        </Link>
      )}
    </Flex>
  </Box>
);

const Projects = () => {
  const router = useRouter();

  return (
    <Box
      maxW="1000px"
      mx="auto"
      px={{ base: 4, md: 8 }}
      pb={10}
      opacity={0}
      animation="fadeSlideUp 0.6s ease-out 0.4s forwards"
    >
      <Text
        fontFamily={MONO_FONT}
        fontSize="sm"
        color={terminal.accent}
        letterSpacing="2px"
        mb={6}
      >
        ## SELECTED WORK
      </Text>
      <Flex direction="column" gap={6}>
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Flex>
      <Flex justify="center" mt={8}>
        <Box
          as="button"
          onClick={() => router.push("/projects")}
          fontFamily={MONO_FONT}
          fontSize="sm"
          color={terminal.textPrimary}
          border="1px solid"
          borderColor={terminal.border}
          borderRadius="6px"
          px={6}
          py={3}
          bg="transparent"
          _hover={{ borderColor: terminal.accent, color: terminal.accent }}
          transition="all 0.2s"
          cursor="pointer"
        >
          <Flex align="center" gap={2}>
            view all projects <FaArrowRight size="14" />
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

export default Projects;
```

Notes: `ProjectCard` and `TechChip` are exported so `pages/projects.tsx` reuses them in Task 8 (DRY — one card implementation for both pages). The `highlights` list ("Key Achievements") is **intentionally dropped** from cards per the approved mockup — the headline metric replaces it; do not re-add it.

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit` — expected: clean.

- [ ] **Step 4: Commit**

```bash
git add src/data/ProjectsData.ts src/components/Projects.tsx
git commit -m "feat: restyle project cards with metrics and terminal palette"
```

### Task 8: /projects page restyle

**Files:**
- Modify: `pages/projects.tsx` (full replace)

- [ ] **Step 1: Replace `pages/projects.tsx`.** Reuses `ProjectCard`; standard canvas replaces the gray header bar; filter row becomes mono chips (green when active); featured flag shows as a small green mono chip above the card via a wrapper:

```tsx
import React, { useState } from 'react';
import { Box, Text, Flex, SimpleGrid } from '@chakra-ui/react';
import { FaArrowLeft } from 'react-icons/fa';
import { allProjects } from '../src/data/ProjectsData';
import { ProjectCard } from '../src/components/Projects';
import { useRouter } from 'next/router';
import { terminal, MONO_FONT } from '../src/theme/terminal';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Full-stack', 'Mobile'];

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const router = useRouter();

  const filteredProjects =
    selectedCategory === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === selectedCategory);

  return (
    <Box minH="100vh">
      <Box maxW="1000px" mx="auto" px={{ base: 4, md: 8 }} py={10}>
        <Box
          as="button"
          onClick={() => router.push('/')}
          fontFamily={MONO_FONT}
          fontSize="sm"
          color={terminal.accent}
          bg="transparent"
          border="none"
          cursor="pointer"
          _hover={{ textDecoration: 'underline' }}
          mb={8}
          display="flex"
          alignItems="center"
          gap={2}
        >
          <FaArrowLeft size="12" /> back
        </Box>

        <Text
          fontFamily={MONO_FONT}
          fontSize="sm"
          color={terminal.accent}
          letterSpacing="2px"
          mb={6}
        >
          ## ALL PROJECTS
        </Text>

        <Flex mb={8} gap={2} wrap="wrap">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Box
                as="button"
                key={category}
                onClick={() => setSelectedCategory(category)}
                fontFamily={MONO_FONT}
                fontSize="xs"
                px={3}
                py={1.5}
                borderRadius="6px"
                border="1px solid"
                borderColor={active ? terminal.accent : terminal.border}
                color={active ? terminal.accent : terminal.textSecondary}
                bg="transparent"
                cursor="pointer"
                _hover={{ borderColor: terminal.accent }}
                transition="all 0.2s"
              >
                {category.toLowerCase()}
              </Box>
            );
          })}
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
          {filteredProjects.map((project) => (
            <Box key={project.id}>
              {project.featured && (
                <Text
                  fontFamily={MONO_FONT}
                  fontSize="xs"
                  color={terminal.accent}
                  border="1px solid"
                  borderColor={terminal.accent}
                  borderRadius="4px"
                  px={2}
                  py={0.5}
                  display="inline-block"
                  mb={2}
                >
                  featured
                </Text>
              )}
              <ProjectCard project={project} />
            </Box>
          ))}
        </SimpleGrid>

        {filteredProjects.length === 0 && (
          <Box textAlign="center" py={12}>
            <Text color={terminal.textSecondary} fontSize="md">
              No projects found in this category.
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProjectsPage;
```

Notes: the old `spacing={24}` (Chakra v2 prop) becomes `gap={6}`; 3-column grid becomes 2-column since the shared card is wider; the `+N more` badge is gone because the shared card shows the full tech stack.

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit` — expected: clean.

- [ ] **Step 3: Commit**

```bash
git add pages/projects.tsx
git commit -m "feat: restyle projects page with shared cards and mono filters"
```

### Task 9: Footer restyle

**Files:**
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Restyle in place** — keep structure, links, and hrefs exactly as they are. Changes only:
  - Add imports: `import { terminal, MONO_FONT } from "../theme/terminal";`
  - Wrap content above the links in a top divider: on the inner `Box maxW="900px"`, add `borderTop="1px solid"` and `borderColor={terminal.divider}`.
  - "Let's Connect" heading: `color={terminal.textPrimary}`.
  - Body text: `color={terminal.textSecondary}`.
  - All four `Link`s: add base `color={terminal.textSecondary}` and replace `_hover={{ color: "blue.300", ... }}` with `_hover={{ color: terminal.accent, transform: "translateY(-2px)" }}`.
  - Copyright/built-with texts: `color={terminal.textTertiary}`, `fontFamily={MONO_FONT}`, `fontSize="xs"`; update year to `© 2026`; replace the red `FaHeart` with plain text "Built with Next.js & Chakra UI" (remove the `FaHeart` import).

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit` — expected: clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "feat: restyle footer to terminal palette"
```

### Task 10: Final verification

- [ ] **Step 1: Full type-check and build**

Run: `npx tsc --noEmit` — expected: clean.
Run: `npm run build` — expected: successful static export to `out/`, no errors.

- [ ] **Step 2: Leftover-style sweep**

Run: `grep -rn "purple\.\|teal\.\|blue\.\|gray\.3\|gray\.4\|gray\.7\|gray\.8\|fadeSlideLeft\|fadeSlideRight\|MatrixBackground" src/components pages src/data`
Expected: no matches (`src/components/Contact.tsx` is exempt — dead file, out of scope).

- [ ] **Step 3: Visual check**

Run: `npm run dev`, open `http://localhost:3000`:
- Blueprint grid visible on `#0d1117` canvas; no Matrix rain.
- Hero: split layout on desktop, stacked on mobile (narrow the window); terminal window shows clock, three `→` lines, blinking cursor.
- All four hero links work; resume opens the PDF; email opens `ramialhussein98@gmail.com`.
- Experience shows 3 roles with bullets, education below with `## EDUCATION` label.
- Featured projects show green metrics; "view all projects" navigates to `/projects`; filters work; `← back` returns home.
- Only green accent anywhere — no teal/purple/blue.

- [ ] **Step 4: Commit any remaining fixes**

```bash
git add -A src pages styles
git commit -m "fix: address visual-check findings for terminal redesign"
```

(Skip if the visual check found nothing.)
