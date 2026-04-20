import React from 'react';

export default function BillTable({ rows, grandSubtotal, grandTotal, deliveryFee, taxRate }) {
  if (!rows?.length) {
    return <p style={{ color: '#888', fontSize: '0.9rem', textAlign: 'center', padding: '2rem' }}>No items yet.</p>;
  }

  return (
    <div className="bill-table-wrap">
      <table className="bill-table">
        <thead>
          <tr>
            <th>Person</th>
            <th className="right">Subtotal</th>
            <th className="right">Delivery Share</th>
            <th className="right">Tax ({(taxRate * 100).toFixed(0)}%)</th>
            <th className="right total-col">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.uid} className="bill-row">
              <td>
                <div className="bill-name">{row.name}</div>
                <div className="bill-items">{row.itemCount} item{row.itemCount !== 1 ? 's' : ''}</div>
              </td>
              <td className="right">₹{row.subtotal.toFixed(2)}</td>
              <td className="right muted">₹{row.deliveryShare.toFixed(2)}</td>
              <td className="right muted">₹{row.taxShare.toFixed(2)}</td>
              <td className="right total-col accent">₹{row.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bill-summary-row">
            <td><strong>Grand Total</strong></td>
            <td className="right"><strong>₹{grandSubtotal.toFixed(2)}</strong></td>
            <td className="right"><strong>₹{deliveryFee.toFixed(2)}</strong></td>
            <td className="right"><strong>₹{(grandSubtotal * taxRate).toFixed(2)}</strong></td>
            <td className="right total-col accent"><strong>₹{grandTotal.toFixed(2)}</strong></td>
          </tr>
        </tfoot>
      </table>

      <style>{`
        .bill-table-wrap {
          width: 100%;
          overflow-x: auto;
        }
        .bill-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.9rem;
          color: #fff;
        }
        .bill-table thead th {
          text-align: left;
          padding: 0.75rem 1rem;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #888;
          border-bottom: 1px solid #222;
        }
        .bill-table th.right,
        .bill-table td.right { text-align: right; }

        .bill-row td {
          padding: 1rem;
          border-bottom: 1px solid #111;
        }
        .bill-row:last-child td { border-bottom: none; }
        .bill-row:hover td { background: #0d0d0d; }

        .bill-name {
          font-weight: 700;
          color: #fff;
          font-size: 0.95rem;
        }
        .bill-items {
          font-size: 0.72rem;
          color: #555;
          margin-top: 0.15rem;
        }

        .muted { color: #666; }
        .total-col { }
        .accent { color: #FF5A5F; font-weight: 800; }

        .bill-summary-row td {
          padding: 1rem;
          border-top: 2px solid #333;
          color: #fff;
        }
        .bill-summary-row .accent {
          font-size: 1.05rem;
        }
      `}</style>
    </div>
  );
}
