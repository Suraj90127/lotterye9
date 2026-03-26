// propertySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";


export const walletList = createAsyncThunk(
  'safe/walletList',
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get('/walletList', {withCredentials:true});

   return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const createSafeWallet = createAsyncThunk(
  'safe/createSafeWallet',
  async ({amount}, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post('/createSafeWallet',{amount:amount} ,{withCredentials:true});

   return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
export const recievedSafeWallet = createAsyncThunk(
  'safe/recievedSafeWallet',
  async (id, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post('/recievedSafeWallet',{id:id}, {withCredentials:true});

   return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);



export const safeReducer = createSlice({
  name: 'safe',
  initialState: {
    loader: false,
    errorMessage: '',
    successMessage: '',
    walletListData:null,
    walletListData2:null,
  },
  reducers: {
    messageClear: (state) => {
      state.errorMessage = '';
      state.successMessage = '';
    },
    game_reset: (state) => {
    //   state.PeriodListData = null;
      // state.wingoBetData='';
    }
  },
  extraReducers: (builder) => {
    builder
  
      .addCase(walletList.pending, (state) => {
        state.loader = true;
      })
      .addCase(walletList.rejected, (state, { payload }) => {
        state.errorMessage = payload?.errorMessage || 'An error occurred';
        state.loader = false;
      })
      .addCase(walletList.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
        state.loader = false;
        state.walletList3 = payload.data; //complete data
        state.walletList2 = payload.data2; //pending data
      })
      .addCase(createSafeWallet.pending, (state) => {
        state.loader = true;
      })
      .addCase(createSafeWallet.rejected, (state, { payload }) => {
        state.errorMessage = payload?.errorMessage || 'An error occurred';
        state.loader = false;
      })
      .addCase(createSafeWallet.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
        state.loader = false;
      })
      .addCase(recievedSafeWallet.pending, (state) => {
        state.loader = true;
      })
      .addCase(recievedSafeWallet.rejected, (state, { payload }) => {
        state.errorMessage = payload?.errorMessage || 'An error occurred';
        state.loader = false;
      })
      .addCase(recievedSafeWallet.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
        state.loader = false;
      })
  }
});

export const { messageClear, safe_reset } = safeReducer.actions;
export default safeReducer.reducer;
