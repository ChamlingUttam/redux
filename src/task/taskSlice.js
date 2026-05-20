import { createSlice,nanoid } from "@reduxjs/toolkit";

const taskSlice = createSlice({
    name:"tasks",
    initialState:{
        items:[],
        filter:"all"
    },
    reducers:{
        addTask:{
            reducer:(state,action)=>{
                state.items.push(action.payload)
            },
            prepare:(text)=>{
                return{
                    payload:{
                        id:nanoid(),
                        text,
                        isComplete:false
                    }
                }
            }
        },
        toggleTask:(state,action)=>{
            const task = state.items.find(t=>t.id === action.payload)
            if(task){
                task.isComplete = !task.isComplete
            }
        },
        deleteTask:(state,action)=>{
            state.items = state.items.filter(t=>t.id!==action.payload)
        },
        setFilter:(state,action)=>{
            state.filter = action.payload
        }
    }
})

export const {addTask,toggleTask,setFilter,deleteTask} = taskSlice.actions
export default taskSlice.reducer