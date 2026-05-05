// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { todoApi } from './APISlice';

export const store = configureStore({
  reducer: {
    
    [todoApi.reducerPath]: todoApi.reducer,

    // todoApi.reducerPath - короче .reducerPath и поста хаму чизай ки ханггоми сохтани createApi({ вот там первый строкада 
    // нависта бдем типа это имя действия
    // todoApi.reducer - .reducer и хами мозги хаму RTK Query через хами хамаи коро кор мекнад
  },
  // Добавляем middleware от API. Это обязательно! 
  // Оно отвечает за кэширование, инвалидацию, поллинг и прочую магию.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoApi.middleware),
});
// middleware -  Оно отвечает за кэширование, инвалидацию, поллинг и прочую магию.
//  getDefaultMiddleware() - это типа базовый правила типа делать асинхроный запрос запришаеть изменить stake напрямую типа такие веши
// .concat() - это метод для соидинения два массива
//  .middleware - короче типа хамаи кора хами по сути мекнад типа берёт данние из кеш-памят если что-то поменялос заставляеть обновиться

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;