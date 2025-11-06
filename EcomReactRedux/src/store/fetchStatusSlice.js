 import { createSlice} from "@reduxjs/toolkit"

 const fetchStatusSlice = createSlice({
        name: 'fetchStatus',
        initialState:{
            fetchDone: false,
            currentlyFetching: false,
        },
        reducers:{
            markFetchDone: (store,action) =>{
                 store.fetchDone = true;
            },
            fetchingStarted: (store,action)=>{
                store.currentlyFetching = true;
            },
            fetchingFinished: (store,action)=>{
              store.currentlyFetching = false;
            },
        }
 })
export const fetchStatusAction = fetchStatusSlice.actions;
 export default fetchStatusSlice;

