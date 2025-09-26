import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
  const res = await axios.get('http://192.168.0.105:3000/api/getUser/allUser');
        console.log(res);
        setContacts(res.data.allContacts || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchContacts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
  await axios.post('http://192.168.0.105:3000/api/user/create', {
        name,
        contact,
      });
      setName('');
      setContact('');
  const contactsRes = await axios.get('http://192.168.0.105:3000/api/getUser/allUser');
  setContacts(contactsRes.data.allContacts || []);
    } catch (error) {
      console.error(error);
    }
  };

  // ...existing code...

  const handleDelete = async (id) => {
    try {
  await axios.delete(`http://192.168.0.105:3000/api/user/delete/${id}`);
      // Refresh contacts after deletion
  const contactsRes = await axios.get('http://192.168.0.105:3000/api/getUser/allUser');
  setContacts(contactsRes.data.allContacts || []);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: 'fit-screen',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        background: 'linear-gradient(135deg, #ffb6b9 0%, #fae3d9 50%, #bbded6 100%)',
        padding: '0',
        margin: '0',
        overflowX: 'hidden',
      }}
    >
      <div
        style={{
          width: '95%',
          maxWidth: '420px',
          margin: '32px auto',
          padding: '0 8px',
          boxSizing: 'border-box',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            color: '#ff6f91',
            marginBottom: '28px',
            fontSize: 'min(8vw, 32px)',
            letterSpacing: '1px',
            fontWeight: 800,
            textShadow: '0 2px 8px #fff6',
          }}
        >
          Contact Saver
        </h2>
        <form
          onSubmit={handleSubmit}
          method="post"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            background: 'linear-gradient(120deg,#fff 80%,#ffe3e3 100%)',
            padding: '26px 12px',
            borderRadius: '22px',
            boxShadow: '0 4px 24px #ffb6b944',
            width: '100%',
            maxWidth: '370px',
            margin: '0 auto',
            boxSizing: 'border-box',
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: '16px',
              borderRadius: '10px',
              border: '2px solid #ff6f91',
              fontSize: '1rem',
              outline: 'none',
              background: '#fff',
              boxShadow: '0 1px 6px #ffb6b944',
              marginBottom: '2px',
              transition: 'border 0.2s',
            }}
          />
          <input
            type="number"
            name="contact"
            placeholder="Contact Number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            style={{
              padding: '16px',
              borderRadius: '10px',
              border: '2px solid #bbded6',
              fontSize: '1rem',
              outline: 'none',
              background: '#fff',
              boxShadow: '0 1px 6px #bbded644',
              marginBottom: '2px',
              transition: 'border 0.2s',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '16px',
              background: 'linear-gradient(90deg,#ff6f91,#bbded6)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1.2rem',
              marginTop: '8px',
              boxShadow: '0 2px 12px #ffb6b944',
              transition: 'background 0.2s',
            }}
          >
            Add Contact
          </button>
        </form>
        <div style={{ marginTop: '36px', background: 'transparent', color: '#222' }}>
          <h3
            style={{
              fontSize: 'min(6vw, 24px)',
              marginBottom: '18px',
              color: '#ff6f91',
              textShadow: '0 1px 4px #fff4',
              fontWeight: 700,
            }}
          >
            Saved Contacts
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: '100%' }}>
            {contacts.map((c, idx) => (
              <li
                key={idx}
                style={{
                  color: '#222',
                  background: 'linear-gradient(90deg,#fff 80%,#bbded6 100%)',
                  marginBottom: '16px',
                  padding: '18px 14px',
                  borderRadius: '14px',
                  boxShadow: '0 2px 16px #bbded644',
                  fontSize: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  border: '1px solid #fae3d9',
                  wordBreak: 'break-word',
                  maxWidth: '100%',
                  position: 'relative',
                }}
              >
                <strong style={{ fontWeight: 700 }}>{c.name}</strong>
                <span style={{ color: '#555', fontSize: '0.9rem' }}>{c.contact}</span>
                <button
                  onClick={() => handleDelete(c._id)}
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    background: '#ff6f91',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                    boxShadow: '0 1px 4px #ffb6b944',
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;