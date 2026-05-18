const PushSubscription = require("../models/PushSubscription");
const { sendPushNotification } = require("../services/notificationService");

exports.subscribe = async (req, res) => {
  try {
    const { endpoint, keys } = req.body;

    if (!endpoint || !keys) {
      return res.status(400).json({
        success: false,
        message: "Subscription tidak valid",
      });
    }

    const [subscription] = await PushSubscription.findOrCreate({
      where: { endpoint },
      defaults: {
        userId: req.user.id,
        endpoint,
        keys,
      },
    });

    res.status(201).json({
      success: true,
      message: "Subscription berhasil disimpan",
      data: subscription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal menyimpan subscription",
      error: error.message,
    });
  }
};

exports.sendTestNotification = async (req, res) => {
  try {
    const subscription = await PushSubscription.findOne({
      where: { userId: req.user.id },
      order: [["createdAt", "DESC"]],
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription tidak ditemukan",
      });
    }

    await sendPushNotification(subscription, {
      title: "WisataKu",
      body: "Notifikasi test berhasil dikirim 🎉",
      url: "/",
    });

    res.json({
      success: true,
      message: "Notifikasi test berhasil dikirim",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengirim notifikasi",
      error: error.message,
    });
  }
};
