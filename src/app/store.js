import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice.js';

 export const store = configureStore({
    reducer: {           // ✅ must be singular
    todo: todoReducer, // ✅ the imported reducer
  },
 });