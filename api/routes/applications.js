const { PrismaClient } = require("@prisma/client");
const { Router } = require("express");
const auth = require("../middleware/auth");

const prisma = new PrismaClient();
const router = Router();

router.use(auth);

router.post("/", async (req, res) => {
  try {
    const { company, companyName, title, jobTitle, link, jobUrl, location, source, status, appliedDate, applicationDate, notes } = req.body;

    const companyNameVal = company || companyName;
    const jobTitleVal = title || jobTitle;
    const jobUrlVal = link || jobUrl || null;
    const applicationDateVal = appliedDate || applicationDate;

    if (!companyNameVal || !jobTitleVal) {
      return res.status(400).json({ error: "Company name and job title are required" });
    }

    const app = await prisma.application.create({
      data: {
        userId: req.userId,
        companyName: companyNameVal,
        jobTitle: jobTitleVal,
        jobUrl: jobUrlVal,
        source: source || "Other",
        status: status || "Saved",
        applicationDate: applicationDateVal ? new Date(applicationDateVal) : new Date(),
        notes: notes || null,
      },
    });

    res.status(201).json(app);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const { search, status, source, sort } = req.query;

    const where = { userId: req.userId };

    if (search) {
      where.OR = [
        { companyName: { contains: search, mode: "insensitive" } },
        { jobTitle: { contains: search, mode: "insensitive" } },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (source) {
      where.source = source;
    }

    const orderBy = sort === "oldest"
      ? { applicationDate: "asc" }
      : { applicationDate: "desc" };

    const apps = await prisma.application.findMany({ where, orderBy });

    // Transform to frontend-friendly format
    const transformed = apps.map(app => ({
      id: app.id,
      company: app.companyName,
      title: app.jobTitle,
      location: "",
      link: app.jobUrl,
      source: app.source,
      status: app.status?.toLowerCase() || "saved",
      appliedDate: app.applicationDate?.toISOString() || app.createdAt.toISOString(),
      notes: app.notes,
      createdAt: app.createdAt.toISOString(),
    }));

    res.json(transformed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const app = await prisma.application.findFirst({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!app) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.json({
      id: app.id,
      company: app.companyName,
      title: app.jobTitle,
      location: "",
      link: app.jobUrl,
      source: app.source,
      status: app.status?.toLowerCase() || "saved",
      appliedDate: app.applicationDate?.toISOString() || app.createdAt.toISOString(),
      notes: app.notes,
      createdAt: app.createdAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const existing = await prisma.application.findFirst({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: "Application not found" });
    }

    const { company, companyName, title, jobTitle, link, jobUrl, source, status, appliedDate, applicationDate, notes } = req.body;

    const companyNameVal = company || companyName;
    const jobTitleVal = title || jobTitle;
    const jobUrlVal = link !== undefined ? (link || null) : (jobUrl !== undefined ? (jobUrl || null) : undefined);
    const applicationDateVal = appliedDate || applicationDate;

    const updated = await prisma.application.update({
      where: { id: req.params.id },
      data: {
        ...(companyNameVal && { companyName: companyNameVal }),
        ...(jobTitleVal && { jobTitle: jobTitleVal }),
        ...(jobUrlVal !== undefined && { jobUrl: jobUrlVal }),
        ...(source && { source }),
        ...(status && { status: status.charAt(0).toUpperCase() + status.slice(1) }),
        ...(applicationDateVal && { applicationDate: new Date(applicationDateVal) }),
        ...(notes !== undefined && { notes: notes || null }),
      },
    });

    res.json({
      id: updated.id,
      company: updated.companyName,
      title: updated.jobTitle,
      location: "",
      link: updated.jobUrl,
      source: updated.source,
      status: updated.status?.toLowerCase() || "saved",
      appliedDate: updated.applicationDate?.toISOString() || updated.createdAt.toISOString(),
      notes: updated.notes,
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.application.findFirst({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: "Application not found" });
    }

    await prisma.application.delete({ where: { id: req.params.id } });
    res.json({ message: "Application deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;