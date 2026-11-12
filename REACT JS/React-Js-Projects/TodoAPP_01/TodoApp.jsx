import { useEffect, useState } from 'react'

const TodoApp = () => {
    const [inputValue, setInputValue] = useState("")

    const [submitValue, setSubmitValue] = useState(() => {
        const savedTasks = localStorage.getItem('todo_List')
        return savedTasks ? JSON.parse(savedTasks) : []
    })

    const [dueDate, setDuaDate] = useState("")

    const [filterTasks, setFilterTasks] = useState('all')

    const [editId, setEditId] = useState(null)
    const [currentTextTodo, setCurrentTextTodo] = useState('')


// fearure 1: Add task 
    const handleAddTask = (e) => {
        e.preventDefault()
        if (inputValue.trim() === "") return
        const newTask = {
            id: Date.now(),
            text: inputValue,
            date: dueDate,
            completed: false
        }
        setSubmitValue((prev) => [...prev, newTask])
        setInputValue("")
        setDuaDate('')
    }
//  feature 2: delete task
    const handleDelete = (deleteId) => {
        const newTasks = submitValue.filter((item) => item.id !== deleteId)
        setSubmitValue(newTasks)
    }

    const handleChacked = (checkedId) => {

        console.log("task id toggle", checkedId)
        const checkedTasks = submitValue.map((task) => {
            if (task.id === checkedId) {
                return { ...task, completed: !task.completed }
            }
            return task
        });

        setSubmitValue(checkedTasks)

    };

    // feature 3: LOCAL STORAGE 
    useEffect(() => {
        localStorage.setItem('todo_List', JSON.stringify(submitValue))
    }, [submitValue])

    const visibleTasks = submitValue.filter((todo) => {
        if (filterTasks === 'completed') {
            return todo.completed === true;
        } else if (filterTasks === 'progress') {
            return todo.completed === false
        } else {
            return true
        }

    })

    // feature 4: handle change date

    const handleChangeDate = (taskId, newDate) => {
        console.log("task id", taskId)
        console.log("newDate", newDate)
        const upadtedTasks = submitValue.map((tas) => {
            if (tas.id === taskId) {
                return { ...tas, date: newDate }
            }
            return tas
        })
        setSubmitValue(upadtedTasks)
    }

    // feature 5 : editing tasks and upadte 


    const handleEditTask = (tasked) => {
        setEditId(tasked.id)
        setCurrentTextTodo(tasked.text)

    }

    const handleSaveBtn = () => {
        if (currentTextTodo.trim() === "") return
        const saved = submitValue.map((edi) => {
            if (edi.id === editId) {
                return { ...edi, text: currentTextTodo }
            }
            return edi
        })
        setSubmitValue(saved)
        setEditId(null)
        setCurrentTextTodo("")


    }

    const handleEdiOrUpadte = (task) => {
        if (editId === task.id) {
            handleSaveBtn();
        } else {
            handleEditTask(task);
        }
    }

    return (
        <div className='bg-gray-200 shadow-md min-h-screen capitalize flex flex-col items-center'>
            <div className=''>
                <div className='bg-white px-4 py-6 w-4xl  m-2'>
                    <div>
                        <h2 className='text-2xl font-bold text-center mb-2'>📝 my todo list app </h2>
                    </div>
                    {/* form  */}

                    <form onSubmit={handleAddTask}>
                        <div className='flex justify-center gap-6'>
                            <input onChange={(e) => setInputValue(e.target.value)} type='text' value={inputValue} className='border rounded-md px-2 py-1 w-full' placeholder='add tasks you want to todo ?' />
                            <button type='submit' className='bg-blue-600 text-white capitalize w-16 h-8 rounded-md text-1xl font-medium'>add</button>
                        </div>
                    </form>


                    {/* filter */}
                    <div className='flex gap-8 justify-center items-center mt-2 capitalize p-2'>
                        <button
                            onClick={() => setFilterTasks('all')}
                            className={`border px-3 rounded-md capitalize ${filterTasks === 'all' ? 'bg-blue-800 text-white border-b-2 cursor-pointer transition-colors font-medium' : 'text-gray-800'}`}>all tasks</button>
                        <button
                            onClick={() => setFilterTasks('progress')}
                            className={`border px-3 rounded-md capitalize ${filterTasks === 'progress' ? 'bg-blue-800 text-white border-b-2 cursor-pointer transition-colors font-medium' : 'text-gray-800'}`}>inprogress</button>
                        <button
                            onClick={() => setFilterTasks('completed')}
                            className={`border px-3 rounded-md capitalize ${filterTasks === 'completed' ? 'bg-blue-800 text-white border-b-2 cursor-pointer transition-colors font-medium' : 'text-gray-800'}`}>completed</button>
                    </div>
                    {/* display data */}
                    <div className='p-2 font-medium text-1xl text-gray-800 capitalize'>
                        <ul className=''>
                            {
                                visibleTasks.map((value) => {
                                    return <li key={value.id} className='flex justify-between items-center px-6 py-2'>
                                        {
                                            <>
                                                <div className='flex gap-2'>
                                                    <input
                                                        onChange={() => handleChacked(value.id)}
                                                        className='w-5 h-5 rounded-full cursor-pointer'
                                                        checked={value.completed}
                                                        type="checkbox" />
                                                    {
                                                        editId === value.id ? (
                                                            <div>
                                                                <input className='boder cursor-pointer boder-blue-500 rounded-md px-2 py-1' type="text" onChange={(e) => setCurrentTextTodo(e.target.value)} value={currentTextTodo} />
                                                            </div>
                                                        ) : (
                                                            <span className={value.completed ? 'line-through' : 'non'}>
                                                                {value.text}</span>
                                                        )
                                                    }
                                                </div>
                                                <div className='flex gap-6'>
                                                    <div className='flex items-center gap-2 mt-2 px-1 text-sm text-gray-600'>
                                                        <label htmlFor={`task-date${value.id}`}>📅Due Date:</label>
                                                        <input
                                                            id={`task-date${value.id}`}
                                                            type="date"
                                                            onChange={(e) => handleChangeDate(value.id, e.target.value)}
                                                            value={value.date}
                                                            className='border rounded-md px-2 py-1'
                                                        />
                                                    </div>
                                                    <div>
                                                        <button
                                                            onClick={() => handleEdiOrUpadte(value)}
                                                            className='bg-blue-600 text-white px-4 py-1 rounded-lg text-1xl capitalize'>
                                                            {
                                                                editId === value.id ? 'update' : 'edit'
                                                            }
                                                        </button>
                                                    </div>
                                                    <span
                                                        onClick={() => handleDelete(value.id)}
                                                        className='text-red-700 text-1xl font-medium cursor-pointer'>
                                                        delete
                                                    </span>

                                                </div>
                                            </>
                                        }
                                    </li>
                                })
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TodoApp;