// frontend/src/components/Receipt.jsx
import jsPDF from 'jspdf';
import 'jspdf-autotable'; // <- This plugin adds autoTable to jsPDF
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './Receipt.css';

const Receipt = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state) navigate('/');
  }, [state, navigate]);

  const downloadPDF = () => {
    const doc = new jsPDF();

    console.log('autoTable type:', typeof doc.autoTable); // should be 'function'

    // ✅ Safeguard to avoid crash
    if (typeof doc.autoTable !== 'function') {
      alert('autoTable plugin is not loaded. Please check installation.');
      return;
    }
    const img = 'data:image/jpeg;base64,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';
    const imgWidth = 10;
    const imgHeight = 10;

    doc.addImage(img, 'JPG', 10, 10, imgWidth, imgHeight);

    doc.setFontSize(14);
    doc.text('IntelliStay', 10 + imgWidth, 10 + imgHeight-3);

    doc.autoTable({
      startY: 30,
      head: [['Hotel Name', 'Hotel ID', 'Payment ID', 'Guest Name', 'Mobile', 'Age', 'Date']],
      body: [[
        state.hotelName || 'N/A',
        state.hotelId,
        state.paymentId,
        state.guestName,
        state.guestMobile,
        state.guestAge,
        new Date().toLocaleDateString()
      ]],
    });

    doc.save('booking_receipt.pdf');
  };

  return (
    state && (
      <div className="receipt-container">
        <h1>Booking Receipt</h1>
        <p><strong>Guest Name:</strong> {state.guestName}</p>
        <p><strong>Guest Mobile:</strong> {state.guestMobile}</p>
        <p><strong>Guest Age:</strong> {state.guestAge}</p>

        <p><strong>Hotel ID:</strong> {state.hotelId}</p>
        <p><strong>Hotel:</strong> {state.hotelName}</p>
        <p><strong>Payment ID:</strong> {state.paymentId}</p>
        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
        <button onClick={downloadPDF}>Download PDF</button>
        <button onClick={() => navigate('/')}>Go to Home</button>
      </div>
    )
  );
};

export default Receipt;
