import React from 'react';
import { useForm } from 'react-hook-form';

const HabitForm = ({ onFormSubmit, closeForm }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = (data) => {
        onFormSubmit(data);
        reset();
        closeForm();
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor='title'>Title</label>
                    <input
                        name='title'
                        placeholder='Enter habit title'
                        {...register('title', { required: true })}
                    />
                    {errors.title && <span>Title is required</span>}
                </div>
                <div>
                    <label htmlFor='frequency'>Frequency</label>
                    <select {...register('frequency')}>
                        <option value='everyday'>Everyday</option>
                        <option value='everyweek'>Every Week</option>
                        <option value='everymonth'>Every Month</option>
                    </select>
                </div>
                <div>
                    <label htmlFor='category'>Category</label>
                    <select {...register('category')}>
                        <option value='work'>Work</option>
                        <option value='study'>Study</option>
                        <option value='sport'>Sport</option>
                    </select>
                </div>
                <div>
                    <label htmlFor='description'>Description</label>
                    <textarea
                        name='description'
                        placeholder='Enter habit description'
                        {...register('description')}
                    />
                </div>
                <input type='submit' />
            </form>
        </div>
    );
};

export default HabitForm;
