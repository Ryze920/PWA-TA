import { QRCodeCanvas } from "qrcode.react";

const QRCodeTicket = ({ order }) => {
  const qrValue = JSON.stringify({
    id: order.id,
    type: order.type,
    date: order.visitDate,
  });

  return (
    <div className="flex flex-col items-center gap-3">
      <QRCodeCanvas
        value={qrValue}
        size={180}
        bgColor="#ffffff"
        fgColor="#000000"
        level="H"
      />

      <p className="text-xs text-gray-500 text-center">
        Tunjukkan QR ini saat masuk
      </p>
    </div>
  );
};

export default QRCodeTicket;
