import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";

const App = () => {
  const [todos, setTodos] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // for submit the todo
  const submit = (data) => {
    toast.success("your todo added 😍");
    setTodos([...todos, data]);

    reset();
  };

  // for delete the todo
  const deleteHandaler = (idx) => {
    setTodos(todos.filter((_, i) => i !== idx));
    toast.message("todo is deleted");
  };

  return (
    <div className="h-screen w-screen flex bg-gray-600">
      <form
        className="h-full w-1/2 flex flex-col items-center justify-center  bg-gray-500 gap-3"
        onSubmit={handleSubmit(submit)}
      >
        <input
          {...register("title", { required: "title can not be empty 😑" })}
          type="text"
          placeholder="title"
          className="w-2/3 h-fit outline-none text-2xl border-b-2"
        />
        {errors && errors.title && errors.title.message && (
          <small className="text-red-950">{errors.title.message}</small>
        )}

        <button className="bg-gray-700 rounded p-2">Create</button>
      </form>

      <div className="w-1/2 h-full py-3 overflow-auto">
        <ul className="scroll w-2/3 h-full m-auto flex flex-col gap-2 overflow-scroll">
          {todos.map((todo, idx) => {
            return (
              <li
                key={idx}
                className="w-full flex justify-between p-2 border-2 border-amber-300 rounded"
              >
                <p>{todo.title}</p>
                <button onClick={() => deleteHandaler(idx)}>❌</button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default App;
