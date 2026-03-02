import React, { useState } from 'react';

const BookingCalendar = () => {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [booked, setBooked] = useState(false);

    const times = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

    const handleBooking = (e) => {
        e.preventDefault();
        if (selectedDate && selectedTime) {
            setBooked(true);
        } else {
            alert('Пожалуйста, выберите дату и время.');
        }
    };

    if (booked) {
        return (
            <div className="booking-success" style={{ textAlign: 'center' }}>
                <h2>Запись подтверждена!</h2>
                <p>Мы ждем вас {selectedDate} в {selectedTime}.</p>
                <button onClick={() => setBooked(false)} className="btn btn-primary" style={{ marginTop: '20px' }}>Записаться еще раз</button>
            </div>
        );
    }

    return (
        <div className="booking-container">
            <h3>Онлайн-запись</h3>
            <form onSubmit={handleBooking}>
                <div className="form-group">
                    <label>Выберите дату:</label>
                    <input
                        type="date"
                        className="form-control"
                        style={{ width: '100%', padding: '10px', margin: '10px 0', borderRadius: '8px', border: '1px solid #ddd' }}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Выберите время:</label>
                    <div className="time-slots">
                        {times.map((t) => (
                            <div
                                key={t}
                                className={`time-slot ${selectedTime === t ? 'selected' : ''}`}
                                onClick={() => setSelectedTime(t)}
                            >
                                {t}
                            </div>
                        ))}
                    </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '30px' }}>
                    Подтвердить запись
                </button>
            </form>
        </div>
    );
};

export default BookingCalendar;
