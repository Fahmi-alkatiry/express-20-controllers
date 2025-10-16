// controllers/buyerController.js

const prisma = require('../lib/prisma');

/**
 * @desc    Mendaftarkan buyer baru
 * @route   POST /api/buyers/register
 * @access  Public
 */
const registerBuyer = async (req, res) => {
  // Ambil data dari body request
  const { phone, username, activation_code, expired } = req.body;

  // Validasi dasar
  if (!phone || !username) {
    return res.status(400).json({ msg: 'Phone number and username are required' });
  }

  try {
    const newBuyer = await prisma.buyer.create({
      data: {
        phone: phone,
        username: username,
        activation_code: activation_code,
        // Pastikan format 'expired' adalah string tanggal ISO 8601 (misal: "2025-12-31T17:00:00.000Z")
        expired: new Date(expired),
      },
    });
    res.status(201).json({ msg: 'Buyer registered successfully', data: newBuyer });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

/**
 * @desc    Mengambil profil buyer beserta riwayat pesanan
 * @route   GET /api/buyers/profile/:id
 * @access  Private (membutuhkan otentikasi)
 */
const getBuyerProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const buyerProfile = await prisma.buyer.findUnique({
      where: { id: parseInt(id) },
      include: {
        // Sertakan riwayat pesanan
        orders: {
          orderBy: {
            createdAt: 'desc', // Urutkan dari yang terbaru
          },
          select: {
            id: true,
            order_code: true,
            total: true,
            createdAt: true,
          },
        },
      },
    });

    if (!buyerProfile) {
      return res.status(404).json({ msg: 'Buyer not found' });
    }

    res.status(200).json(buyerProfile);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

/**
 * @desc    Memperbarui profil buyer
 * @route   PUT /api/buyers/profile/:id
 * @access  Private
 */
const updateBuyerProfile = async (req, res) => {
  const { id } = req.params;
  // Ambil data yang boleh diubah dari body
  const { phone, username } = req.body;

  try {
    const updatedBuyer = await prisma.buyer.update({
      where: { id: parseInt(id) },
      data: {
        phone: phone,
        username: username,
      },
    });
    res.status(200).json({ msg: 'Profile updated successfully', data: updatedBuyer });
  } catch (error) {
    // Tangani jika buyer yang akan diupdate tidak ada
    if (error.code === 'P2025') {
      return res.status(404).json({ msg: 'Buyer not found' });
    }
    res.status(500).json({ msg: error.message });
  }
};

const getAllBuyers = async (req, res) => {
  try {
    const buyers = await prisma.buyer.findMany();
    res.status(200).json(buyers);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};


module.exports = {
  registerBuyer,
  getBuyerProfile,
  updateBuyerProfile,
  getAllBuyers
};