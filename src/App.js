import { useState } from 'react';
import './App.css';
import { useContactStore } from './store/contactStore';

function App() {
  const contacts = useContactStore((state) => state.contacts);
  const addContact = useContactStore((state) => state.addContact);
  const removeContact = useContactStore((state) => state.removeContact);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      return;
    }

    addContact(name, phone);
    setName('');
    setPhone('');
  };

  return (
    <main className="app">
      <section className="app__card">
        <h1 className="app__title">Список контактов</h1>
        <p className="app__subtitle">
          Добавляйте контакты и удаляйте ненужные. Новые записи появляются
          сверху.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="contact-form__field">
            Имя
            <input
              className="contact-form__input"
              type="text"
              placeholder="Например, Айжан"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label className="contact-form__field">
            Телефон
            <input
              className="contact-form__input"
              type="tel"
              placeholder="номер беки не принимаем "
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </label>

          <button className="contact-form__button" type="submit">
            Добавить контакт
          </button>
        </form>

        {contacts.length === 0 ? (
          <div className="contact-list__empty">
            Контактов пока нет. Добавьте первый контакт через форму выше.
          </div>
        ) : (
          <ul className="contact-list">
            {contacts.map((contact) => (
              <li className="contact-item" key={contact.id}>
                <div className="contact-item__content">
                  <span className="contact-item__name">{contact.name}</span>
                  <span className="contact-item__phone">{contact.phone}</span>
                </div>

                <button
                  className="contact-item__delete"
                  type="button"
                  onClick={() => removeContact(contact.id)}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
