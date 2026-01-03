// Redux/Store/index.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartReducer from "../Reducer/Cart";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

const persistConfig = {
  key: "root",
  storage,
};

const rootReducer = combineReducers({
  productcart: cartReducer,
});

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

const Store = configureStore({
  reducer: persistedReducer,
});

export default Store;
