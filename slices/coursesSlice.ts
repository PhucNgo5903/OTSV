import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Course } from '../types';


export const fetchCourses = createAsyncThunk(
    'courses/fetch', 
    async (q: { q?: string; category?: string } = {}) => {
        const params = new URLSearchParams();
        if (q.q) params.set('q', q.q);
        if (q.category) params.set('category', q.category);
        const res = await fetch('/api/courses?' + params.toString());
        return (await res.json()) as Course[];
    }
);


const coursesSlice = createSlice({
name: 'courses',
initialState: { list: [] as Course[], loading: false },
reducers: {},
extraReducers: (builder) => {
builder.addCase(fetchCourses.pending, (s) => { s.loading = true; });
builder.addCase(fetchCourses.fulfilled, (s, a) => { s.list = a.payload; s.loading = false; });
builder.addCase(fetchCourses.rejected, (s) => { s.loading = false; });
},
});


export default coursesSlice.reducer;