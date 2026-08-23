const { Pool } = require('pg');
const pool = new Pool();

exports.getAllBots = async (req, res) => {
  try {
    const { 
      category, 
      minPrice, 
      maxPrice, 
      language, 
      search,
      sortBy = 'popularity',
      page = 1,
      limit = 12
    } = req.query;

    let query = `
      SELECT 
        b.*,
        AVG(r.rating) as avg_rating,
        COUNT(DISTINCT r.id) as reviews_count,
        COUNT(DISTINCT o.id) as sales_count
      FROM bots b
      LEFT JOIN reviews r ON r.bot_id = b.id
      LEFT JOIN orders o ON o.bot_id = b.id AND o.status = 'completed'
      WHERE 1=1
    `;

    const params = [];
    let paramIndex = 1;

    if (category) {
      params.push(category);
      query += ` AND b.category = $${paramIndex++}`;
    }

    if (minPrice) {
      params.push(minPrice);
      query += ` AND b.price >= $${paramIndex++}`;
    }

    if (maxPrice) {
      params.push(maxPrice);
      query += ` AND b.price <= $${paramIndex++}`;
    }

    if (language) {
      params.push(language);
      query += ` AND b.language = $${paramIndex++}`;
    }

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (b.title ILIKE $${paramIndex} OR b.description ILIKE $${paramIndex})`;
    }

    query += ` GROUP BY b.id`;

    // Сортировка
    switch(sortBy) {
      case 'price_low':
        query += ` ORDER BY b.price ASC`;
        break;
      case 'price_high':
        query += ` ORDER BY b.price DESC`;
        break;
      case 'rating':
        query += ` ORDER BY avg_rating DESC`;
        break;
      case 'newest':
        query += ` ORDER BY b.created_at DESC`;
        break;
      default:
        query += ` ORDER BY sales_count DESC, avg_rating DESC`;
    }

    // Пагинация
    const offset = (page - 1) * limit;
    query += ` LIMIT $${paramIndex++} OFFSET $${paramIndex}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);
    
    res.json({
      success: true,
      data: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: await getTotalCount()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getBotBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const result = await pool.query(`
      SELECT 
        b.*,
        AVG(r.rating) as avg_rating,
        COUNT(DISTINCT r.id) as reviews_count,
        COUNT(DISTINCT o.id) as sales_count
      FROM bots b
      LEFT JOIN reviews r ON r.bot_id = b.id
      LEFT JOIN orders o ON o.bot_id = b.id AND o.status = 'completed'
      WHERE b.slug = $1
      GROUP BY b.id
    `, [slug]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Bot not found' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.createBot = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      category,
      tags,
      language,
      features,
      requirements,
      demo_bot_url,
      delivery_type
    } = req.body;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const result = await pool.query(`
      INSERT INTO bots (
        title, slug, description, price, category, 
        tags, language, features, requirements, 
        demo_bot_url, delivery_type
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `, [
      title, slug, description, price, category,
      tags, language, features, requirements,
      demo_bot_url, delivery_type
    ]);

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};