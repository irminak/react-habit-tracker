import React from 'react';
import HabitItem from './HabitItem';

const HabitList = ({ habits, toggleHabit, deleteHabit }) => {
    return (
        <div>
            {habits.map((habit) => {
                return (
                    <HabitItem
                        key={habit.id}
                        habitData={habit}
                        toggleHabit={toggleHabit}
                        deleteHabit={deleteHabit}
                    />
                );
            })}
        </div>
    );
};

export default HabitList;
