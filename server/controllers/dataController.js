const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM ElectricCarData', (err, results) => {
    if (err) res.status(500).send(err);
    res.json(results);
  });
};

exports.getById = (req, res) => {
  db.query('SELECT * FROM ElectricCarData WHERE id = ?', [req.params.id], (err, results) => {
    if (err) res.status(500).send(err);
    res.json(results[0]);
  });
};

exports.deleteById = (req, res) => {
  db.query('DELETE FROM ElectricCarData WHERE id = ?', [req.params.id], (err) => {
    if (err) res.status(500).send(err);
    res.sendStatus(204);
  });
};

exports.search = (req, res) => {
  const term = `%${req.params.term}%`;
  db.query('SELECT * FROM ElectricCarData WHERE Model LIKE ? OR Brand LIKE ?', [term, term], (err, results) => {
    if (err) res.status(500).send(err);
    res.json(results);
  });
};

exports.filter = (req, res) => {
  const { column, operator, value } = req.body;

  let query = '';
  let val = value;

  switch (operator.toLowerCase()) {
    case 'equals':
    case '=':
      query = `SELECT * FROM ElectricCarData WHERE \`${column}\` = ?`;
      break;
    case 'contains':
      query = `SELECT * FROM ElectricCarData WHERE \`${column}\` LIKE ?`;
      val = `%${value}%`;
      break;
    case 'starts with':
      query = `SELECT * FROM ElectricCarData WHERE \`${column}\` LIKE ?`;
      val = `${value}%`;
      break;
    case 'ends with':
      query = `SELECT * FROM ElectricCarData WHERE \`${column}\` LIKE ?`;
      val = `%${value}`;
      break;
    case 'is empty':
      query = `SELECT * FROM ElectricCarData WHERE \`${column}\` = '' OR \`${column}\` IS NULL`;
      break;
    case '>':
    case '<':
    case '>=':
    case '<=':
      query = `SELECT * FROM ElectricCarData WHERE \`${column}\` ${operator} ?`;
      break;
    default:
      return res.status(400).send("Unsupported operator");
  }

  if (operator.toLowerCase() === 'is empty') {
    db.query(query, (err, results) => {
      if (err) res.status(500).send(err);
      res.json(results);
    });
  } else {
    db.query(query, [val], (err, results) => {
      if (err) res.status(500).send(err);
      res.json(results);
    });
  }
};