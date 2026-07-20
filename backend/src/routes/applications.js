const { PrismaClient } = require("@prisma/client");
const { Router } = require("express");
const auth = require("../middleware/auth");

const prisma = new PrismaClient();
const router = Router();

router.use(auth);

router.post("/", async (req, res) => {
  try {
    const { companyName, jobTitle, jobUrl, source, status, applicationDate, notes } = req.body;

    if (!companyName || !jobTitle || !applicationDate) {
      return res.status(400).json({ error: "Company name, job title and application date are required" });
    }

    const app = await prisma.application.create({
      data: {
        userId: req.userId,
        companyName,
        jobTitle,
        jobUrl: jobUrl || null,
        source: source || "Other",
        status: status || "Saved",
        applicationDate: new Date(applicationDate),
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

    const apps = await prisma.application.findMany({
      where,
      orderBy,
    });

    res.json(apps);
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

    res.json(app);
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

    const { companyName, jobTitle, jobUrl, source, status, applicationDate, notes } = req.body;

    const updated = await prisma.application.update({
      where: { id: req.params.id },
      data: {
        ...(companyName && { companyName }),
        ...(jobTitle && { jobTitle }),
        ...(jobUrl !== undefined && { jobUrl: jobUrl || null }),
        ...(source && { source }),
        ...(status && { status }),
        ...(applicationDate && { applicationDate: new Date(applicationDate) }),
        ...(notes !== undefined && { notes: notes || null }),
      },
    });

    res.json(updated);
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
