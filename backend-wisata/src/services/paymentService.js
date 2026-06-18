// services/paymentService.js
const midtransClient = require("midtrans-client");

const snap = new midtransClient.Snap({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === "true",
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY,
});
const coreApi = new midtransClient.CoreApi({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === "true",
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY,
});

// services/paymentService.js
exports.createSnapTransaction = async (order, customer) => {
  const shortOrderId = order.id.split("-")[0];
  const timestamp = Date.now().toString(36);
  const midtransOrderId = `WK-${shortOrderId}-${timestamp}`;

  const claimParam = order.claimToken ? `&claimToken=${order.claimToken}` : "";

  const parameter = {
    transaction_details: {
      order_id: midtransOrderId,
      gross_amount: Number(order.total),
    },
    customer_details: {
      first_name: customer.name,
      email: customer.email,
    },
    item_details: [
      {
        id: order.refId,
        price: Number(order.price),
        quantity: Number(order.qty),
        name: order.title.substring(0, 50),
      },
    ],
    callbacks: {
      finish: `https://www.kahyangantiket.com/success?orderId=${order.id}${claimParam}`,
      error: `https://www.kahyangantiket.com/payment-error?orderId=${order.id}`,
      pending: `https://www.kahyangantiket.com/payment-pending?orderId=${order.id}`,
    },
  };

  const transaction = await snap.createTransaction(parameter);
  return {
    midtransOrderId,
    snapToken: transaction.token,
    snapRedirectUrl: transaction.redirect_url,
  };
};

exports.handleNotification = async (notificationJson) => {
  return await coreApi.transaction.notification(notificationJson);
};

exports.getTransactionStatus = async (midtransOrderId) => {
  return await coreApi.transaction.status(midtransOrderId);
};
