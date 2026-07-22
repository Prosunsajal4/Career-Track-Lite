const { PrismaClient } = require("@prisma/client");
const { Router } = require("express");
const auth = require("../middleware/auth");

const prisma = new PrismaClient();
const router = Router();

router.use(auth);

router.get("/stats", async (req, res) => {
  try {
    const apps = await prisma.application.findMany({
      where: { userId: req.userId },
      select: { status: true, createdAt: true },
    });

    const stats = {
      total: apps.length,
      saved: 0,
      applied: 0,
      assessment: 0,
      interview: 0,
      rejected: 0,
      offer: 0,
    };

    apps.forEach((app) => {
      const key = app.status.toLowerCase();
      if (stats[key] !== undefined) {
        stats[key]++;
      }
    });

    const recent = await prisma.application.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    res.json({ stats, recent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
