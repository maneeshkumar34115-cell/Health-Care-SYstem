const express = require('express');
const Article = require('../models/Article');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };
    
    const articles = await Article.find(query);
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/seed', async (req, res) => {
  try {
    const dummyArticles = [
      {
        title: "Benefits of almond oil for face",
        description: "Almond oil is rich in Vitamin E and antioxidants, making it a perfect natural moisturizer.",
        category: "Skincare",
        benefits: ["Hydrates skin", "Reduces dark circles", "Improves complexion"],
        usage_guide: ["Wash face thoroughly", "Take 2-3 drops of oil", "Massage gently in circular motion", "Leave overnight"],
        image_url: "/images/almond_oil_1773613878083.png"
      },
      {
        title: "Natural remedies for dry skin",
        description: "Discover simple homeopathic and natural remedies to combat dry and flaky skin during winters.",
        category: "Home remedies",
        benefits: ["Soothes irritation", "Locks moisture", "Prevents flaking"],
        usage_guide: ["Use honey and yogurt mask", "Apply aloe vera gel daily", "Drink plenty of water"],
        image_url: "/images/dry_skin_1773613894025.png"
      },
      {
        title: "Tips for healthy hair growth",
        description: "A comprehensive guide to growing thicker, healthier hair using natural oils and scalp massage.",
        category: "Haircare",
        benefits: ["Strengthens roots", "Reduces hair fall", "Improves volume"],
        usage_guide: ["Warm coconut or jojoba oil", "Massage scalp for 10 minutes", "Leave for 2 hours before washing"],
        image_url: "/images/healthy_hair_1773613914122.png"
      }
    ];
    await Article.deleteMany({});
    await Article.insertMany(dummyArticles);
    res.json({ message: 'Dummy articles seeded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to seed articles' });
  }
});

module.exports = router;
