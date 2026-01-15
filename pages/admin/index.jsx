// ==================================================
// FILE: pages/admin/index.jsx - Complete Admin Dashboard
// ==================================================
import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('content');
    const [content, setContent] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [activities, setActivities] = useState([]);
    const [partners, setPartners] = useState([]);
    const [editingItem, setEditingItem] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load data function - BEFORE useEffect
    const loadData = async () => {
        try {
            setLoading(true);
            const [contentRes, destRes, actRes, partRes] = await Promise.all([
                fetch('/api/content'),
                fetch('/api/destinations'),
                fetch('/api/activities'),
                fetch('/api/partners')
            ]);

            setContent(await contentRes.json());
            setDestinations(await destRes.json());
            setActivities(await actRes.json());
            setPartners(await partRes.json());
        } catch (error) {
            console.error('Error loading data:', error);
            alert('Error loading data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Handle content updates
    const handleUpdateContent = async (section, data) => {
        try {
            const res = await fetch(`/api/content-section?section=${section}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert('✅ Updated successfully!');
                loadData();
                setEditingItem(null);
            }
        } catch (error) {
            alert('❌ Error: ' + error.message);
        }
    };

    const handleUpdateDestination = async (id, data) => {
        try {
            const res = await fetch(`/api/destination-single?id=${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert('✅ Updated!');
                loadData();
                setEditingItem(null);
            }
        } catch (error) {
            alert('❌ Error: ' + error.message);
        }
    };

    const handleDeleteDestination = async (id) => {
        if (!confirm('Delete this destination?')) return;

        try {
            const res = await fetch(`/api/destination-single?id=${id}`, {
                method: 'DELETE'
            });

            if (res.ok) {
                alert('✅ Deleted!');
                loadData();
            }
        } catch (error) {
            alert('❌ Error: ' + error.message);
        }
    };

    // Handle activity updates
    const handleUpdateActivity = async (id, data) => {
        try {
            const res = await fetch(`/api/activities/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert('✅ Activity updated!');
                loadData();
                setEditingItem(null);
            }
        } catch (error) {
            alert('❌ Error: ' + error.message);
        }
    };

    // Handle partner updates
    const handleUpdatePartner = async (id, data) => {
        try {
            const res = await fetch(`/api/partners/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert('✅ Partner updated!');
                loadData();
                setEditingItem(null);
            }
        } catch (error) {
            alert('❌ Error: ' + error.message);
        }
    };

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f5f5f5'
            }}>
                <h2 style={{ color: '#09C6AB' }}>Loading...</h2>
            </div>
        );
    }

    return (
        <>
            <Head>
                <title>Admin Dashboard - KnowMore Cambodia</title>
            </Head>

            <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: '20px' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    {/* Header */}
                    <div style={{
                        background: '#fff',
                        padding: '20px 30px',
                        borderRadius: '8px',
                        marginBottom: '30px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        <h1 style={{ color: '#333', margin: 0 }}>🎨 Admin Dashboard</h1>
                        <p style={{ color: '#666', margin: '5px 0 0 0' }}>Manage your website content</p>
                    </div>

                    {/* Tabs */}
                    <div style={{
                        display: 'flex',
                        gap: '10px',
                        marginBottom: '30px',
                        flexWrap: 'wrap'
                    }}>
                        {['content', 'destinations', 'activities', 'partners'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => {
                                    setActiveTab(tab);
                                    setEditingItem(null);
                                }}
                                style={{
                                    padding: '12px 24px',
                                    background: activeTab === tab ? '#09C6AB' : '#fff',
                                    color: activeTab === tab ? '#fff' : '#333',
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    textTransform: 'capitalize',
                                    fontWeight: activeTab === tab ? '600' : '400',
                                    fontSize: '15px',
                                    transition: 'all 0.3s ease',
                                    boxShadow: activeTab === tab ? '0 4px 12px rgba(9, 198, 171, 0.3)' : 'none'
                                }}
                            >
                                {tab} ({
                                    tab === 'content' ? content.length :
                                        tab === 'destinations' ? destinations.length :
                                            tab === 'activities' ? activities.length :
                                                partners.length
                                })
                            </button>
                        ))}
                    </div>

                    {/* Content Tab */}
                    {activeTab === 'content' && (
                        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                            <h2 style={{ marginBottom: '25px', color: '#333' }}>📝 Site Content</h2>
                            {content.map(item => (
                                <div key={item.id} style={{
                                    borderBottom: '1px solid #eee',
                                    padding: '20px 0',
                                    marginBottom: '20px'
                                }}>
                                    <h3 style={{
                                        color: '#09C6AB',
                                        textTransform: 'capitalize',
                                        marginBottom: '15px',
                                        fontSize: '20px'
                                    }}>
                                        {item.section.replace(/_/g, ' ')}
                                    </h3>
                                    {editingItem === item.section ? (
                                        <ContentEditForm
                                            item={item}
                                            onSave={(data) => handleUpdateContent(item.section, data)}
                                            onCancel={() => setEditingItem(null)}
                                        />
                                    ) : (
                                        <div>
                                            {item.title && (
                                                <p style={{ marginBottom: '10px' }}>
                                                    <strong>Title:</strong> {item.title}
                                                </p>
                                            )}
                                            {item.subtitle && (
                                                <p style={{ marginBottom: '10px' }}>
                                                    <strong>Subtitle:</strong> {item.subtitle}
                                                </p>
                                            )}
                                            {item.description && (
                                                <p style={{ marginBottom: '10px' }}>
                                                    <strong>Description:</strong> {item.description}
                                                </p>
                                            )}
                                            {item.button_text && (
                                                <p style={{ marginBottom: '10px' }}>
                                                    <strong>Button:</strong> {item.button_text} → {item.button_link}
                                                </p>
                                            )}
                                            <button
                                                onClick={() => setEditingItem(item.section)}
                                                style={{
                                                    padding: '10px 20px',
                                                    background: '#09C6AB',
                                                    color: '#fff',
                                                    border: 'none',
                                                    borderRadius: '6px',
                                                    cursor: 'pointer',
                                                    marginTop: '10px',
                                                    fontSize: '14px',
                                                    fontWeight: '500'
                                                }}
                                            >
                                                ✏️ Edit
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Destinations Tab */}
                    {activeTab === 'destinations' && (
                        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                                <h2 style={{ margin: 0, color: '#333' }}>🗺️ Destinations</h2>
                                <p style={{ color: '#666', margin: 0 }}>Total: {destinations.length}</p>
                            </div>

                            <div style={{ display: 'grid', gap: '20px' }}>
                                {destinations.map((dest) => (
                                    <div key={dest.id} style={{
                                        border: '1px solid #eee',
                                        borderRadius: '8px',
                                        padding: '20px',
                                        background: dest.is_active ? '#fff' : '#f9f9f9'
                                    }}>
                                        {editingItem === `dest-${dest.id}` ? (
                                            <DestinationEditForm
                                                item={dest}
                                                onSave={(data) => handleUpdateDestination(dest.id, data)}
                                                onCancel={() => setEditingItem(null)}
                                            />
                                        ) : (
                                            <>
                                                <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
                                                    {dest.image_url && (
                                                        <img
                                                            src={dest.image_url}
                                                            alt={dest.title}
                                                            style={{
                                                                width: '150px',
                                                                height: '100px',
                                                                objectFit: 'cover',
                                                                borderRadius: '6px'
                                                            }}
                                                        />
                                                    )}
                                                    <div style={{ flex: 1 }}>
                                                        <h3 style={{ color: '#333', marginBottom: '8px' }}>{dest.title}</h3>
                                                        <p style={{ color: '#666', marginBottom: '8px' }}>{dest.description}</p>
                                                        <div style={{ display: 'flex', gap: '15px', fontSize: '14px', color: '#999' }}>
                                                            <span>📍 {dest.location}</span>
                                                            <span>🏷️ {dest.category}</span>
                                                            <span>{dest.is_featured ? '⭐ Featured' : ''}</span>
                                                            <span>{dest.is_active ? '✅ Active' : '❌ Inactive'}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                                    <button
                                                        onClick={() => setEditingItem(`dest-${dest.id}`)}
                                                        style={{
                                                            padding: '8px 16px',
                                                            background: '#09C6AB',
                                                            color: '#fff',
                                                            border: 'none',
                                                            borderRadius: '5px',
                                                            cursor: 'pointer',
                                                            fontSize: '14px'
                                                        }}
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteDestination(dest.id)}
                                                        style={{
                                                            padding: '8px 16px',
                                                            background: '#ff4444',
                                                            color: '#fff',
                                                            border: 'none',
                                                            borderRadius: '5px',
                                                            cursor: 'pointer',
                                                            fontSize: '14px'
                                                        }}
                                                    >
                                                        🗑️ Delete
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Activities Tab */}
                    {activeTab === 'activities' && (
                        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                            <h2 style={{ marginBottom: '25px', color: '#333' }}>🎯 Activities</h2>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                                {activities.map((activity) => (
                                    <div key={activity.id} style={{
                                        border: '1px solid #eee',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        background: activity.is_active ? '#fff' : '#f9f9f9'
                                    }}>
                                        {activity.image_url && (
                                            <img
                                                src={activity.image_url}
                                                alt={activity.title}
                                                style={{
                                                    width: '100%',
                                                    height: '200px',
                                                    objectFit: 'cover'
                                                }}
                                            />
                                        )}
                                        <div style={{ padding: '15px' }}>
                                            <h3 style={{ color: '#333', marginBottom: '8px', fontSize: '18px' }}>
                                                {activity.title}
                                            </h3>
                                            <p style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>
                                                {activity.description}
                                            </p>
                                            <div style={{ fontSize: '13px', color: '#999', marginBottom: '15px' }}>
                                                🏷️ {activity.category} • {activity.is_active ? '✅ Active' : '❌ Inactive'}
                                            </div>
                                            <button
                                                onClick={() => setEditingItem(`activity-${activity.id}`)}
                                                style={{
                                                    padding: '8px 16px',
                                                    background: '#09C6AB',
                                                    color: '#fff',
                                                    border: 'none',
                                                    borderRadius: '5px',
                                                    cursor: 'pointer',
                                                    fontSize: '14px',
                                                    width: '100%'
                                                }}
                                            >
                                                ✏️ Edit
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Partners Tab */}
                    {activeTab === 'partners' && (
                        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                            <h2 style={{ marginBottom: '25px', color: '#333' }}>🤝 Partners</h2>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                                {partners.map((partner) => (
                                    <div key={partner.id} style={{
                                        border: '1px solid #eee',
                                        borderRadius: '8px',
                                        padding: '20px',
                                        textAlign: 'center',
                                        background: partner.is_active ? '#fff' : '#f9f9f9'
                                    }}>
                                        {partner.logo_url && (
                                            <img
                                                src={partner.logo_url}
                                                alt={partner.name}
                                                style={{
                                                    maxWidth: '100%',
                                                    height: '80px',
                                                    objectFit: 'contain',
                                                    marginBottom: '15px'
                                                }}
                                            />
                                        )}
                                        <h3 style={{ color: '#333', fontSize: '16px', marginBottom: '8px' }}>
                                            {partner.name}
                                        </h3>
                                        {partner.website && (
                                            <a
                                                href={partner.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{ color: '#09C6AB', fontSize: '13px', display: 'block', marginBottom: '10px' }}
                                            >
                                                🔗 Visit Website
                                            </a>
                                        )}
                                        <div style={{ fontSize: '13px', color: '#999', marginBottom: '15px' }}>
                                            {partner.is_active ? '✅ Active' : '❌ Inactive'}
                                        </div>
                                        <button
                                            onClick={() => setEditingItem(`partner-${partner.id}`)}
                                            style={{
                                                padding: '8px 16px',
                                                background: '#09C6AB',
                                                color: '#fff',
                                                border: 'none',
                                                borderRadius: '5px',
                                                cursor: 'pointer',
                                                fontSize: '14px',
                                                width: '100%'
                                            }}
                                        >
                                            ✏️ Edit
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

// Content Edit Form Component
function ContentEditForm({ item, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        title: item.title || '',
        subtitle: item.subtitle || '',
        description: item.description || '',
        button_text: item.button_text || '',
        button_link: item.button_link || '',
        image_url: item.image_url || ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Title:</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ddd',
                        fontSize: '14px'
                    }}
                />
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Subtitle:</label>
                <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ddd',
                        fontSize: '14px'
                    }}
                />
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Description:</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ddd',
                        fontSize: '14px',
                        fontFamily: 'inherit'
                    }}
                />
            </div>

            {item.section !== 'footer_copyright' && (
                <>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Button Text:</label>
                        <input
                            type="text"
                            value={formData.button_text}
                            onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ddd',
                                fontSize: '14px'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Button Link:</label>
                        <input
                            type="text"
                            value={formData.button_link}
                            onChange={(e) => setFormData({ ...formData, button_link: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '5px',
                                border: '1px solid #ddd',
                                fontSize: '14px'
                            }}
                        />
                    </div>
                </>
            )}

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button
                    type="submit"
                    style={{
                        padding: '10px 24px',
                        background: '#09C6AB',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}
                >
                    💾 Save Changes
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    style={{
                        padding: '10px 24px',
                        background: '#666',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}
                >
                    ✖️ Cancel
                </button>
            </div>
        </form>
    );
}

// Destination Edit Form Component
function DestinationEditForm({ item, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        title: item.title || '',
        description: item.description || '',
        image_url: item.image_url || '',
        category: item.category || '',
        location: item.location || '',
        is_featured: item.is_featured || false,
        is_active: item.is_active !== false
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Title:</label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '5px',
                            border: '1px solid #ddd',
                            fontSize: '14px'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Location:</label>
                    <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '5px',
                            border: '1px solid #ddd',
                            fontSize: '14px'
                        }}
                    />
                </div>
            </div>

            <div style={{ marginTop: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Description:</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '5px',
                        border: '1px solid #ddd',
                        fontSize: '14px',
                        fontFamily: 'inherit'
                    }}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Image URL:</label>
                    <input
                        type="text"
                        value={formData.image_url}
                        onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                        placeholder="/images/destination.jpg"
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '5px',
                            border: '1px solid #ddd',
                            fontSize: '14px'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Category:</label>
                    <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="cultural, beach, city"
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '5px',
                            border: '1px solid #ddd',
                            fontSize: '14px'
                        }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginTop: '15px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        checked={formData.is_featured}
                        onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                    />
                    <span>⭐ Featured</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    />
                    <span>✅ Active</span>
                </label>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button
                    type="submit"
                    style={{
                        padding: '10px 24px',
                        background: '#09C6AB',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}
                >
                    💾 Save Changes
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    style={{
                        padding: '10px 24px',
                        background: '#666',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}
                >
                    ✖️ Cancel
                </button>
            </div>
        </form>
    );
}