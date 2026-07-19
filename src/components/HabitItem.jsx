import React, { useState } from 'react';

const HabitItem = ({ habitData, toggleHabit, deleteHabit }) => {
    const [openDescription, setOpenDescription] = useState(false);

    if (!habitData) return null;

    return (
        <div>
            <h2 onClick={() => setOpenDescription(!openDescription)}>
                {habitData.title}
            </h2>
            {openDescription && <p>Description: {habitData.description}</p>}
            <p>Frequency: {habitData.frequency}</p>
            <p>Category: {habitData.category}</p>
            <div>
                <label htmlFor='completed'>Done</label>
                <input
                    type='checkbox'
                    name='completed'
                    checked={habitData.completed}
                    onChange={() => {
                        toggleHabit(habitData.id);
                    }}
                />
            </div>
            <div>
                <button
                    className='delete'
                    onClick={() => deleteHabit(habitData.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default HabitItem;
