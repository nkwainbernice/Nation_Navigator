import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  voiceEnabled: true,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    toggleVoice: (state) => {
      state.voiceEnabled = !state.voiceEnabled;
    },
    setVoiceEnabled: (state, action) => {
      state.voiceEnabled = action.payload;
    },
  },
});

export const { toggleVoice, setVoiceEnabled } = settingsSlice.actions;
export default settingsSlice.reducer;