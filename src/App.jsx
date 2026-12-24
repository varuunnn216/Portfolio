import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Hub } from "@lucasmarkes/hairline/react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Code } from "@astryxdesign/core/Code";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Layout } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Text } from "@astryxdesign/core/Text";
import { Theme } from "@astryxdesign/core/theme";
import { TopNav, TopNavHeading, TopNavItem } from "@astryxdesign/core/TopNav";
import { VStack } from "@astryxdesign/core/VStack";
import { themes, defaultThemeSlug } from "./astryx-themes";
import { RagDiagram, SdlcDiagram } from "./components/ArchitectureDiagrams";
import {
  CERTIFICATIONS,
  COMPACT_PROJECTS,
  DELIVERY_SKILLS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROFILE,
  SCIENTIFIC_PROJECT,
  SKILL_GROUPS,
} from "./data/portfolio";

const HAS_RESUME = typeof __HAS_RESUME__ !== "undefined" && __HAS_RESUME__;

const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const DIAGRAMS = {
  "rag-workbench": RagDiagram,
  "sdlc-orchestrator": SdlcDiagram,
};

function formatMetric({ end, suffix = "", decimals = 0 }) {
  return `${end.toFixed(decimals)}${suffix}`;
}

/** The section the reader is in, for the nav's selected item. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

/*
 * The pre-paint script in index.html sets data-theme on <html> from the saved choice or the
 * system setting. Astryx's Theme rewrites that attribute from its mode prop as soon as it
 * mounts, so read the value here, when the module loads, before React touches it.
 */
const prePaintMode =
  typeof document === "undefined" ? null : document.documentElement.getAttribute("data-theme");

/** Dark or light. Renders dark on the server, then switches before the first paint. */
function useThemeMode() {
  const [mode, setMode] = useState("dark");
  useLayoutEffect(() => {
    if (prePaintMode === "light" || prePaintMode === "dark") setMode(prePaintMode);
  }, []);
  const choose = (next) => {
    setMode(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can refuse storage; the choice still applies to this visit.
    }
  };
  return [mode, choose];
}

function prefersReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return true;
  }
}

/**
 * Fades sections in as they scroll into view. Content is visible in the prerendered HTML;
 * only elements still below the fold are hidden, and only once this runs.
 */
function useScrollReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("is-visible");
      else observer.observe(el);
    });
    document.documentElement.classList.add("reveal-ready");
    return () => observer.disconnect();
  }, []);
}

/** A ripple from the press point on every button, removed when its animation ends. */
function usePressRipple() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const onDown = (event) => {
      const button = event.target.closest?.(".astryx-button");
      if (!button) return;
      const box = button.getBoundingClientRect();
      const size = Math.max(box.width, box.height) * 2;
      const ripple = document.createElement("span");
      ripple.className = "press-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - box.left - size / 2}px`;
      ripple.style.top = `${event.clientY - box.top - size / 2}px`;
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
}

const NUMBER_PATTERN = /^(\D*)(\d+(?:\.\d+)?)(\D*)$/;

/**
 * Counts a figure up from zero the first time it scrolls into view. Renders the final value
 * on the server and for anything already on screen, so nothing jumps on load.
 */
function CountUp({ value }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const match = NUMBER_PATTERN.exec(value);
    const el = ref.current;
    if (!match || !el || prefersReducedMotion() || !("IntersectionObserver" in window)) {
      return undefined;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    const [, prefix, digits, suffix] = match;
    const end = parseFloat(digits);
    const decimals = (digits.split(".")[1] || "").length;
    const format = (n) => `${prefix}${n.toFixed(decimals)}${suffix}`;
    let frame = 0;
    setShown(format(0));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const startedAt = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - startedAt) / 1100);
          setShown(format(end * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else setShown(value);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

function SectionHead({ id, title, intro }) {
  return (
    <VStack gap={2} maxWidth={680} className="reveal section-head">
      <Heading level={2} type="display-3" id={id}>
        {title}
      </Heading>
      {intro && (
        <Text type="large" weight="normal" color="secondary" textWrap="pretty">
          {intro}
        </Text>
      )}
    </VStack>
  );
}

function Section({ id, labelledBy, children }) {
  return (
    <VStack
      as="section"
      id={id}
      aria-labelledby={labelledBy}
      gap={6}
      paddingBlock={3}
    >
      <Divider />
      {children}
    </VStack>
  );
}

function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);
  useEffect(() => setIsPlaying(!prefersReducedMotion()), []);
  return (
    <VStack
      as="section"
      aria-labelledby="hero-heading"
      paddingBlockStart={6}
      paddingBlockEnd={4}
    >
      <Grid columns={{ minWidth: 340, max: 2 }} gap={10} align="center">
        <VStack gap={5} hAlign="start" className="hero-intro">
          <VStack gap={3}>
            <Heading level={1} type="display-1" id="hero-heading">
              {PROFILE.name}
            </Heading>
            <Text type="large" weight="normal" textWrap="balance">
              {PROFILE.headline}.
            </Text>
            <Text color="secondary" textWrap="pretty">
              {PROFILE.subline}
            </Text>
          </VStack>
          <HStack gap={3} wrap="wrap">
            <Button
              label="See the projects"
              variant="primary"
              size="lg"
              href="#projects"
            />
            <Button
              label="Email me"
              size="lg"
              href={`mailto:${PROFILE.email}`}
            />
          </HStack>
          <HStack gap={2} vAlign="center">
            <StatusDot variant="success" label="Available" />
            <Text type="supporting" color="secondary" textWrap="pretty">
              {PROFILE.availability}
            </Text>
          </HStack>
        </VStack>
        <VStack className="hero-figure">
          <Hub
            play={isPlaying}
            intensity={0.55}
            aria-label="A hub with eight tiles on dashed links; the tile under the pointer rises and its link turns solid, like an agent calling one of its tools"
          />
        </VStack>
      </Grid>
    </VStack>
  );
}

function About() {
  const facts = [
    { label: "Based in", value: "Hyderabad, India" },
    { label: "At Accenture", value: "Since Feb 2024, full stack" },
    { label: "Now", value: "AI in SDLC team, Accenture, since Feb 2026" },
    { label: "Focus", value: "AI agents, MCP, RAG and evals" },
  ];
  return (
    <Section id="about" labelledBy="about-heading">
      <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="start">
        <SectionHead id="about-heading" title="About" intro={PROFILE.about} />
        <Grid
          columns={{ minWidth: 200, max: 2 }}
          columnGap={6}
          rowGap={5}
          className="reveal-stagger"
        >
          {facts.map((f) => (
            <VStack key={f.label} gap={1}>
              <Text type="supporting" color="secondary">
                {f.label}
              </Text>
              <Text weight="medium">{f.value}</Text>
            </VStack>
          ))}
        </Grid>
      </Grid>
    </Section>
  );
}

function Screenshot({ src, alt, domain, isFirst = false }) {
  return (
    <Card padding={0} className="shot">
      <VStack>
        <HStack paddingInline={3} paddingBlock={2}>
          <Text type="code" color="secondary">
            {domain}
          </Text>
        </HStack>
        <img
          src={src}
          alt={alt}
          loading={isFirst ? "eager" : "lazy"}
          fetchPriority={isFirst ? "high" : "auto"}
          decoding="async"
          width="1280"
          height="800"
        />
      </VStack>
    </Card>
  );
}

function FeaturedProject({ project, isFirst }) {
  const Diagram = DIAGRAMS[project.id];
  return (
    <VStack as="article" gap={5} aria-labelledby={`${project.id}-title`}>
      <Grid columns={{ minWidth: 340, max: 2 }} gap={8} align="start" className="reveal">
        <Screenshot
          src={project.image}
          alt={project.imageAlt}
          domain={project.domain}
          isFirst={isFirst}
        />
        <VStack gap={4}>
          <HStack gap={3} vAlign="center" wrap="wrap">
            <Heading level={3} id={`${project.id}-title`}>
              {project.title}
            </Heading>
            <HStack gap={1.5} vAlign="center">
              <StatusDot variant="success" label={project.status} />
              <Text type="supporting" color="secondary">
                {project.status}
              </Text>
            </HStack>
          </HStack>
          <Text textWrap="pretty">{project.summary}</Text>
          <HStack gap={2} wrap="wrap">
            {project.tech.map((t) => (
              <Code key={t} color="secondary">
                {t}
              </Code>
            ))}
          </HStack>
          <HStack gap={3} wrap="wrap">
            <Button
              label="Live demo"
              variant="primary"
              size="lg"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
            <Button
              label="Code"
              size="lg"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
          </HStack>
        </VStack>
      </Grid>

      {project.metrics.length > 0 && (
        <VStack gap={3}>
          <Text type="supporting" color="secondary" textWrap="pretty">
            {project.evalLabel}
          </Text>
          <Grid
            columns={{ minWidth: 150, max: 6 }}
            columnGap={6}
            rowGap={4}
            className="reveal-stagger"
          >
            {project.metrics.map((m) => (
              <VStack key={m.label} gap={0.5}>
                <Text size="xl" weight="bold" color="accent" hasTabularNumbers>
                  <CountUp value={formatMetric(m)} />
                </Text>
                <Text type="supporting">{m.label}</Text>
                {m.note && (
                  <Text type="supporting" color="secondary">
                    {m.note}
                  </Text>
                )}
              </VStack>
            ))}
          </Grid>
        </VStack>
      )}

      <Collapsible
        defaultIsOpen={false}
        trigger={
          <Text weight="medium">How it works and what I would improve</Text>
        }
      >
        <VStack gap={4} paddingBlock={3}>
          {Diagram && <Diagram />}
          <List listStyle="disc" density="compact">
            {project.improvements.map((item) => (
              <ListItem
                key={item}
                label={<Text textWrap="pretty">{item}</Text>}
              />
            ))}
          </List>
        </VStack>
      </Collapsible>
    </VStack>
  );
}

function Projects() {
  return (
    <Section id="projects" labelledBy="projects-heading">
      <SectionHead
        id="projects-heading"
        title="Featured projects"
        intro="Live systems, each with its own evaluation where one exists."
      />
      <VStack gap={10}>
        {FEATURED_PROJECTS.map((p, i) => (
          <FeaturedProject key={p.id} project={p} isFirst={i === 0} />
        ))}
      </VStack>

      <VStack gap={5} paddingBlockStart={4}>
        <Heading level={3}>Other projects</Heading>
        <Grid columns={{ minWidth: 340, max: 2 }} gap={8} align="center" className="reveal">
          <Screenshot
            src={SCIENTIFIC_PROJECT.image}
            alt={SCIENTIFIC_PROJECT.imageAlt}
            domain={SCIENTIFIC_PROJECT.domain}
          />
          <VStack gap={3}>
            <Heading level={4}>{SCIENTIFIC_PROJECT.title}</Heading>
            <Text textWrap="pretty">{SCIENTIFIC_PROJECT.description}</Text>
            <HStack gap={2} wrap="wrap">
              {SCIENTIFIC_PROJECT.tech.map((t) => (
                <Code key={t} color="secondary">
                  {t}
                </Code>
              ))}
            </HStack>
            <HStack gap={4}>
              <Link href={SCIENTIFIC_PROJECT.liveUrl} isExternalLink>
                Live demo
              </Link>
              <Link href={SCIENTIFIC_PROJECT.repoUrl} isExternalLink>
                Code
              </Link>
            </HStack>
          </VStack>
        </Grid>
        <List hasDividers edge="flush">
          {COMPACT_PROJECTS.map((p) => (
            <ListItem
              key={p.title}
              align="first-line"
              label={<Text weight="medium">{p.title}</Text>}
              description={
                <Text type="supporting" color="secondary">
                  {p.description} {p.tech.join(", ")}.
                </Text>
              }
              endContent={
                <Link href={p.repoUrl} isExternalLink>
                  Code
                </Link>
              }
            />
          ))}
        </List>
      </VStack>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading">
      <SectionHead id="experience-heading" title="Experience and education" />
      {EXPERIENCE.map((job) => (
        <VStack key={job.id} gap={6} className="reveal">
          <HStack gap={4} wrap="wrap" hAlign="between" vAlign="end">
            <VStack gap={1}>
              <Heading level={3}>{job.role}</Heading>
              <Text color="secondary">
                {job.company}, {job.location}
              </Text>
            </VStack>
            <Text color="secondary" hasTabularNumbers>
              {job.period}
            </Text>
          </HStack>
          {job.highlights?.length > 0 && (
            <Grid columns={{ minWidth: 200, max: 3 }} gap={4} className="reveal-stagger">
              {job.highlights.map((h) => (
                <div key={h.label} className="stat-tile">
                  <VStack gap={1}>
                    <Text type="display-3" color="accent" hasTabularNumbers>
                      <CountUp value={h.value} />
                    </Text>
                    <Text color="secondary" textWrap="pretty">
                      {h.label}
                    </Text>
                  </VStack>
                </div>
              ))}
            </Grid>
          )}
          <Grid columns={{ minWidth: 300, max: 2 }} gap={8}>
            {job.groups.map((g) => (
              <VStack key={g.title} gap={3}>
                <HStack gap={2} wrap="wrap" vAlign="center">
                  <Heading level={4}>{g.title}</Heading>
                  {g.period && (
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {g.period}
                    </Text>
                  )}
                </HStack>
                <List listStyle="disc" density="compact">
                  {g.points.map((point) => (
                    <ListItem key={point} label={<Text textWrap="pretty">{point}</Text>} />
                  ))}
                </List>
              </VStack>
            ))}
          </Grid>
        </VStack>
      ))}
      <Divider />
      <Grid columns={{ minWidth: 260, max: 2 }} gap={6}>
        <VStack gap={2}>
          <Heading level={4}>Education</Heading>
          <Text weight="medium">{EDUCATION.degree}</Text>
          <Text color="secondary">
            {EDUCATION.institution}, {EDUCATION.year}
          </Text>
        </VStack>
        <VStack gap={2}>
          <Heading level={4}>Certifications</Heading>
          <List hasDividers density="compact" edge="flush">
            {CERTIFICATIONS.map((c) => (
              <ListItem
                key={c.name}
                label={<Text>{c.name}</Text>}
                endContent={
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    {c.date}
                  </Text>
                }
              />
            ))}
          </List>
        </VStack>
      </Grid>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <SectionHead id="skills-heading" title="Skills" />
      <Grid
        columns={{ minWidth: 220, max: 4 }}
        columnGap={8}
        rowGap={6}
        className="reveal-stagger"
      >
        {SKILL_GROUPS.map((g) => (
          <VStack key={g.group} gap={2}>
            <Heading level={4}>{g.group}</Heading>
            <Text color="secondary" textWrap="pretty">
              {g.items.join(", ")}
            </Text>
          </VStack>
        ))}
      </Grid>
      <VStack gap={2} className="reveal">
        <Heading level={4}>Delivery</Heading>
        <Text color="secondary" textWrap="pretty">
          {DELIVERY_SKILLS.join(", ")}
        </Text>
      </VStack>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" labelledBy="contact-heading">
      <Grid columns={{ minWidth: 320, max: 2 }} gap={8} align="center" className="reveal">
        <SectionHead
          id="contact-heading"
          title="Get in touch"
          intro="Email is the quickest way to reach me about AI Engineer or Forward Deployed Engineer roles."
        />
        <HStack gap={3} wrap="wrap" hAlign="end" className="contact-actions">
          <Button
            label={PROFILE.email}
            variant="primary"
            size="lg"
            href={`mailto:${PROFILE.email}`}
          />
          <Button
            label="LinkedIn"
            size="lg"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          />
          <Button
            label="GitHub"
            size="lg"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          />
        </HStack>
      </Grid>
    </Section>
  );
}

export default function App() {
  const active = useActiveSection();
  const [mode, setMode] = useThemeMode();
  useScrollReveal();
  usePressRipple();

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <span className="site-backdrop" aria-hidden="true" />
      <span className="scroll-progress" aria-hidden="true" />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AppShell
        height="auto"
        variant="surface"
        topNav={
          <TopNav
            heading={
              <TopNavHeading heading={PROFILE.name} headingHref="#top" />
            }
            startContent={NAV_ITEMS.map((item) => (
              <TopNavItem
                key={item.id}
                label={item.label}
                href={`#${item.id}`}
                isSelected={active === item.id}
              />
            ))}
            endContent={
              <HStack gap={3} vAlign="center">
                {HAS_RESUME && (
                  <Button
                    label="Resume"
                    size="sm"
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                )}
                <SegmentedControl
                  label="Colour theme"
                  size="sm"
                  value={mode}
                  onChange={setMode}
                >
                  <SegmentedControlItem value="dark" label="Dark" />
                  <SegmentedControlItem value="light" label="Light" />
                </SegmentedControl>
              </HStack>
            }
          />
        }
      >
        <Layout height="auto" contentWidth={1120} padding={6}>
          <VStack as="main" id="main" gap={8} paddingInline={4}>
            <span id="top" />
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Contact />
            <VStack as="footer" gap={4} paddingBlockEnd={8}>
              <Divider />
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
                <Text type="supporting" color="secondary">
                  {PROFILE.name}, {new Date().getFullYear()}
                </Text>
                <HStack gap={4}>
                  <Link href={`mailto:${PROFILE.email}`}>Email</Link>
                  <Link href={PROFILE.github} isExternalLink>
                    GitHub
                  </Link>
                  <Link href={PROFILE.linkedin} isExternalLink>
                    LinkedIn
                  </Link>
                </HStack>
              </HStack>
            </VStack>
          </VStack>
        </Layout>
      </AppShell>
    </Theme>
  );
}
