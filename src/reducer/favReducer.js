export const favReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE':
      const isExist = state.find(p => p.id === action.payload.id);
      let newState;
      if (isExist) {
        newState = state.filter(p => p.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }
      // Persistence in localStorage
      localStorage.setItem('favs', JSON.stringify(newState));
      return newState;
    default:
      return state;
  }
};