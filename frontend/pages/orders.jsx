import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    try {
      const resp = await axios.get('/api/orders'); // Backend endpoint koji vraća ordere sa metafield statusom
      setOrders(resp.data);
    } catch (e) {
      alert('Greška pri dohvaćanju ordera.');
    }
    setLoading(false);
  }

  async function sendOrder(orderId) {
    try {
      await axios.post(`/api/orders/${orderId}/send`); // Backend endpoint za ručno slanje jednog ordera
      alert('Order uspešno poslat!');
      fetchOrders(); // refresh liste
    } catch (e) {
      alert('Slanje ordera nije uspelo.');
    }
  }

  if (loading) return <p>Učitavanje...</p>;

  const sentOrders = orders.filter(o => o.metafield?.order_sent === 'true');
  const unsentOrders = orders.filter(o => !o.metafield || o.metafield.order_sent !== 'true');

  return (
    <div>
      <h2>Poslati orderi</h2>
      <ul>
        {sentOrders.map(o => <li key={o.id}>Order #{o.id}</li>)}
      </ul>

      <h2>Nisu poslati</h2>
      <ul>
        {unsentOrders.map(o => (
          <li key={o.id}>
            Order #{o.id} <button onClick={() => sendOrder(o.id)}>Pošalji sada</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
