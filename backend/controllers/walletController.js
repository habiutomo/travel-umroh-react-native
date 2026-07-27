const db = require('../config/database');

exports.getWallet = async (req, res) => {
  try {
    const [wallets] = await db.query('SELECT * FROM wallets WHERE user_id = ?', [req.user.id]);
    if (wallets.length === 0) {
      await db.query('INSERT INTO wallets (user_id, balance) VALUES (?, 0)', [req.user.id]);
      return res.json({ balance: 0 });
    }
    res.json(wallets[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const [wallet] = await db.query('SELECT id FROM wallets WHERE user_id = ?', [req.user.id]);
    if (wallet.length === 0) return res.json([]);

    const [transactions] = await db.query('SELECT * FROM wallet_transactions WHERE wallet_id = ? ORDER BY created_at DESC LIMIT 50', [wallet[0].id]);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
