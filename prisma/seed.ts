// prisma/seed.ts
import { randomUUID } from "crypto";
import { ProjectType, PublishStatus } from "./generated/prisma/client";
import prisma from "./db";

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data (optional)
  await prisma.contactMessage.deleteMany();
  await prisma.visitor.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.skill.deleteMany();

  // Hapus data dengan foreign keys terlebih dahulu
  await prisma.blog.deleteMany();
  await prisma.project.deleteMany();
  await prisma.category.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  // Seed Admin User
  const adminUser = await prisma.user.create({
    data: {
      id: randomUUID(),
      name: "Admin User",
      email: "admin@example.com",
      emailVerified: true,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      role: "admin",
    },
  });

  console.log("✅ Admin user seeded");

  // Seed Categories
  const categories = await prisma.category.createMany({
    data: [
      { id: randomUUID(), name: "Web Development" },
      { id: randomUUID(), name: "Data Science" },
      { id: randomUUID(), name: "Machine Learning" },
      { id: randomUUID(), name: "Programming" },
      { id: randomUUID(), name: "DevOps" },
    ],
  });

  console.log("✅ Categories seeded");

  // Get category IDs for later use
  const webDevCategory = await prisma.category.findFirst({
    where: { name: "Web Development" },
  });
  const dataScienceCategory = await prisma.category.findFirst({
    where: { name: "Data Science" },
  });
  const devOpsCategory = await prisma.category.findFirst({
    where: { name: "DevOps" },
  });

  // Seed Tags
  const tags = await prisma.tag.createMany({
    data: [
      { id: randomUUID(), name: "JavaScript" },
      { id: randomUUID(), name: "TypeScript" },
      { id: randomUUID(), name: "React" },
      { id: randomUUID(), name: "Next.js" },
      { id: randomUUID(), name: "Node.js" },
      { id: randomUUID(), name: "Python" },
      { id: randomUUID(), name: "Data Analysis" },
      { id: randomUUID(), name: "AI" },
      { id: randomUUID(), name: "Database" },
      { id: randomUUID(), name: "Docker" },
    ],
  });

  console.log("✅ Tags seeded");

  // Get tag IDs for later use
  const jsTag = await prisma.tag.findFirst({ where: { name: "JavaScript" } });
  const tsTag = await prisma.tag.findFirst({ where: { name: "TypeScript" } });
  const reactTag = await prisma.tag.findFirst({ where: { name: "React" } });
  const nextjsTag = await prisma.tag.findFirst({ where: { name: "Next.js" } });
  const nodeTag = await prisma.tag.findFirst({ where: { name: "Node.js" } });
  const pythonTag = await prisma.tag.findFirst({ where: { name: "Python" } });
  const dataAnalysisTag = await prisma.tag.findFirst({
    where: { name: "Data Analysis" },
  });
  const aiTag = await prisma.tag.findFirst({ where: { name: "AI" } });
  const dockerTag = await prisma.tag.findFirst({ where: { name: "Docker" } });

  // Seed Blogs
  const blog1 = await prisma.blog.create({
    data: {
      id: randomUUID(),
      title: "Getting Started with Next.js 14",
      slug: "getting-started-with-nextjs-14",
      excerpt:
        "Learn the basics of Next.js 14 and its new features for modern web development",
      content:
        "# Getting Started with Next.js 14\n\nNext.js 14 introduces several exciting new features...",
      coverImage:
        "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: PublishStatus.PUBLISHED,
      views: 1500,
      readTime: 8,
      authorId: adminUser.id,
      categoryId: webDevCategory?.id || "",
      tags: {
        connect: [
          { id: jsTag?.id || "" },
          { id: tsTag?.id || "" },
          { id: reactTag?.id || "" },
          { id: nextjsTag?.id || "" },
        ],
      },
    },
  });

  const blog2 = await prisma.blog.create({
    data: {
      id: randomUUID(),
      title: "Data Analysis with Python Pandas",
      slug: "data-analysis-with-python-pandas",
      excerpt:
        "Complete guide to data analysis and manipulation using Pandas library in Python",
      content:
        "# Data Analysis with Python Pandas\n\nPandas is the most popular data manipulation library in Python...",
      coverImage:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: PublishStatus.PUBLISHED,
      views: 850,
      readTime: 12,
      authorId: adminUser.id,
      categoryId: dataScienceCategory?.id || "",
      tags: {
        connect: [
          { id: pythonTag?.id || "" },
          { id: dataAnalysisTag?.id || "" },
          { id: aiTag?.id || "" },
        ],
      },
    },
  });

  const blog3 = await prisma.blog.create({
    data: {
      id: randomUUID(),
      title: "Docker for Beginners",
      slug: "docker-for-beginners",
      excerpt:
        "Introduction to Docker and containerization for modern application development",
      content:
        "# Docker for Beginners\n\nDocker revolutionizes how we build, ship, and run applications...",
      coverImage:
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: PublishStatus.DRAFT,
      views: 0,
      readTime: 10,
      authorId: adminUser.id,
      categoryId: devOpsCategory?.id || "",
      tags: {
        connect: [{ id: dockerTag?.id || "" }, { id: nodeTag?.id || "" }],
      },
    },
  });

  console.log("✅ Blogs seeded");

  // Seed Projects
  const project1 = await prisma.project.create({
    data: {
      id: randomUUID(),
      title: "E-Commerce Platform",
      slug: "e-commerce-platform",
      description:
        "Fullstack e-commerce website with modern features including cart, checkout, and admin dashboard",
      content:
        "# E-Commerce Platform\n\nA complete e-commerce solution built with modern technologies...",
      thumbnail:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      images: [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=50",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
        "Stripe",
      ],
      githubUrl: "https://github.com/username/ecommerce",
      demoUrl: "https://ecommerce-demo.example.com",
      type: ProjectType.FULLSTACK,
      isFeatured: true,
      status: PublishStatus.PUBLISHED,
      authorId: adminUser.id,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      id: randomUUID(),
      title: "Customer Analytics Dashboard",
      slug: "customer-analytics-dashboard",
      description:
        "Real-time data visualization and analysis dashboard for customer behavior and sales metrics",
      content:
        "# Customer Analytics Dashboard\n\nInteractive dashboard for analyzing customer data and business metrics...",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      ],
      techStack: ["Python", "FastAPI", "React", "D3.js", "PostgreSQL", "Redis"],
      githubUrl: "https://github.com/username/analytics-dashboard",
      demoUrl: "https://analytics-demo.example.com",
      type: ProjectType.DATA_ANALYSIS,
      isFeatured: false,
      status: PublishStatus.PUBLISHED,
      authorId: adminUser.id,
    },
  });

  console.log("✅ Projects seeded");

  // Seed Certificates
  const certificates = await prisma.certificate.createMany({
    data: [
      {
        id: randomUUID(),
        title: "Full Stack Web Development",
        issuer: "Coursera",
        description:
          "Complete full stack development certification covering frontend, backend, and database technologies",
        credentialId: "CERT123456",
        credentialUrl: "https://coursera.org/verify/CERT123456",
        image:
          "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2076&q=80",
        issuedAt: new Date("2023-06-15"),
      },
      {
        id: randomUUID(),
        title: "Data Science Specialization",
        issuer: "edX",
        description:
          "Advanced data science and machine learning certification covering statistical analysis and predictive modeling",
        credentialId: "DS2023XYZ",
        credentialUrl: "https://edx.org/verify/DS2023XYZ",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        issuedAt: new Date("2023-03-20"),
      },
    ],
  });

  console.log("✅ Certificates seeded");

  // Seed Skills
  const skills = await prisma.skill.createMany({
    data: [
      {
        id: randomUUID(),
        name: "JavaScript",
        level: 90,
        category: "Frontend",
        icon: "SiJavascript",
      },
      {
        id: randomUUID(),
        name: "TypeScript",
        level: 85,
        category: "Frontend",
        icon: "SiTypescript",
      },
      {
        id: randomUUID(),
        name: "React",
        level: 88,
        category: "Frontend",
        icon: "SiReact",
      },
      {
        id: randomUUID(),
        name: "Next.js",
        level: 85,
        category: "Frontend",
        icon: "SiNextdotjs",
      },
      {
        id: randomUUID(),
        name: "Node.js",
        level: 82,
        category: "Backend",
        icon: "SiNodedotjs",
      },
      {
        id: randomUUID(),
        name: "Python",
        level: 85,
        category: "Backend",
        icon: "SiPython",
      },
      {
        id: randomUUID(),
        name: "PostgreSQL",
        level: 80,
        category: "Database",
        icon: "SiPostgresql",
      },
      {
        id: randomUUID(),
        name: "MongoDB",
        level: 75,
        category: "Database",
        icon: "SiMongodb",
      },
      {
        id: randomUUID(),
        name: "Docker",
        level: 78,
        category: "DevOps",
        icon: "SiDocker",
      },
      {
        id: randomUUID(),
        name: "AWS",
        level: 70,
        category: "Cloud",
        icon: "SiAmazonaws",
      },
    ],
  });

  console.log("✅ Skills seeded");

  // Seed Contact Messages
  const contactMessages = await prisma.contactMessage.createMany({
    data: [
      {
        id: randomUUID(),
        name: "John Doe",
        email: "john@example.com",
        message:
          "Hi, I would like to discuss a potential project collaboration.",
        isRead: true,
      },
      {
        id: randomUUID(),
        name: "Jane Smith",
        email: "jane@example.com",
        message: "Great blog posts! Looking forward to more content.",
        isRead: false,
      },
    ],
  });

  console.log("✅ Contact messages seeded");

  // Seed Visitors
  const visitors = await prisma.visitor.createMany({
    data: [
      {
        id: randomUUID(),
        ip: "192.168.1.1",
        userAgent:
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        page: "/blog/getting-started-with-nextjs-14",
      },
      {
        id: randomUUID(),
        ip: "192.168.1.2",
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        page: "/projects/e-commerce-platform",
      },
    ],
  });

  console.log("✅ Visitors seeded");

  console.log("🎉 Seed completed successfully!");
  console.log("📋 Admin credentials:");
  console.log("   Email: admin@example.com");
  console.log("   Password: admin123");
}

main()
  .catch((e) => {
    console.error("❌ Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
