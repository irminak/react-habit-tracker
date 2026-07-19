import './App.css';
import HabitForm from './components/HabitForm';
import { useState } from 'react';
import HabitList from './components/HabitList';

function App() {
    const [habits, setHabits] = useState([]);
    const [openAddForm, setOpenAddForm] = useState(false);

    const addHabit = (habit) => {
        const newHabit = {
            id: crypto.randomUUID(),
            completed: false,
            ...habit,
        };
        setHabits((prevHabits) => [...prevHabits, newHabit]);
    };

    const toggleHabit = (id) => {
        setHabits((prev) =>
            prev.map((habit) =>
                habit.id === id
                    ? { ...habit, completed: !habit.completed }
                    : habit,
            ),
        );
    };

    const deleteHabit = (id) => {
        setHabits((prev) => prev.filter((habit) => habit.id !== id));
    };

    return (
        <div className='wrapper'>
            <h1>Habit tracker (humiliating)</h1>
            <button
                onClick={() => {
                    setOpenAddForm(!openAddForm);
                }}
            >
                Add habit +
            </button>
            {openAddForm ? (
                <HabitForm
                    onFormSubmit={addHabit}
                    closeForm={() => setOpenAddForm(false)}
                />
            ) : (
                <HabitList
                    habits={habits}
                    toggleHabit={toggleHabit}
                    deleteHabit={deleteHabit}
                />
            )}
        </div>
    );
}
export default App;
