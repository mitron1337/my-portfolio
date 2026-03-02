import React, { useState } from 'react';

const Gallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);

    const images = [
        { title: 'Вечерний макияж', before: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80', after: 'https://images.unsplash.com/photo-1481325544412-f0435291ebb8?auto=format&fit=crop&w=400&q=80' },
        { title: 'Свадебная прическа', before: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80', after: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=400&q=80' },
        { title: 'Уход за лицом', before: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc206e?auto=format&fit=crop&w=400&q=80', after: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=400&q=80' }
    ];

    return (
        <div className="gallery-container">
            <div className="gallery-grid">
                {images.map((item, index) => (
                    <div key={index} className="gallery-item-wrapper" onClick={() => setSelectedImg(item)}>
                        <div className="gallery-item">
                            <img src={item.after} alt={item.title} />
                            <div className="gallery-label">{item.title}</div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedImg && (
                <div className="modal-overlay" onClick={() => setSelectedImg(null)}>
                    <div className="modal-body gallery-view" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedImg(null)}>&times;</button>
                        <h3>{selectedImg.title}</h3>
                        <div className="before-after" style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                            <div style={{ flex: 1 }}>
                                <p>До</p>
                                <img src={selectedImg.before} alt="Before" style={{ width: '100%', borderRadius: '8px' }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <p>После</p>
                                <img src={selectedImg.after} alt="After" style={{ width: '100%', borderRadius: '8px' }} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
