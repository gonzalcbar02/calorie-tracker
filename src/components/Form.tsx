import { useState, ChangeEvent, FormEvent, Dispatch, useEffect } from "react"
import { v4 as uuidV4 } from "uuid";
import { categories } from "../data/category"
import { Activity } from "../types";
import { ActivityActions, ActivityState } from "../reducers/activity-reducers";

type FormProps = {
    dispatch : Dispatch<ActivityActions>,
    state: ActivityState
}

const initialState : Activity = {
    id: uuidV4(),
    category : 1,
    name : '',
    calories: 0
}

export default function Form({dispatch, state} : FormProps) {

    const [activity, setActivity] = useState<Activity>(initialState);

    useEffect(() =>{
        if(state.activeId){
            const selectedActivity = state.activities.filter( stateActivity => stateActivity.id === state.activeId )[0]
            setActivity(selectedActivity)
        }
    }, [state.activeId])

    const handleChange  = (event : ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) => {
        const  isNumberField = ['category','calories'].includes(event.target.id);

        setActivity({
            ...activity,
            [event.target.id] : isNumberField ? +event.target.value : event.target.value
        })
    }

    const isValidActivity = () =>{
        const {name, calories} = activity
        return name.trim() !== '' && calories > 0;
    }

    const handleSubmit = (e : FormEvent<HTMLFormElement>)  => {
        e.preventDefault()

        dispatch({type: 'save-activity', payload: {newActivity : activity} })
        setActivity( {...initialState, id: uuidV4()}  )

    } 

    return (
        <form
         className="space-y-5 bg-white shadow p-10 rounded-lg  "
         onSubmit={handleSubmit}
        >
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="category" className=" font-bold">Categoria:</label>
                <select 
                    id="category"
                    value={activity.category}
                    onChange={handleChange}
                    className="border border-slate-300 p-2 rounded-lg w-full bg-white">
            
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="name" className="font-bold">Actividad:</label>
                <input  
                    id="name"
                    type="text"
                    value={activity.name}
                    onChange={handleChange}
                    className="border border-slate-300 p-2 rounded-lg" 
                    placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta" />
            </div>
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="calories" className=" font-bold">Calorias:</label>
                <input 
                    id="calories"
                    value={activity.calories}
                    onChange={handleChange}
                    type="number"
                    className="border border-slate-300 p-2 rounded-lg" 
                    placeholder="Calorias. Ej. 300 o 500 " />
            </div>
            <input 
                type="submit"
                className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10 "
                value={activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
                disabled={!isValidActivity()}
            />
        </form>
    )
}
