import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { FaCheck } from "react-icons/fa";



type ToDo = {
  id: number;
  title: string;
  completed: boolean
}




function Todo() {

  // GET
  const [post, setPost] = useState<ToDo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // POST
  const [title, setTitle] = useState<string>("");
  const [completed, setCompleted] = useState<boolean>(false);
  // PATCH
  const [edditID, setEdditID] = useState<number | null>(null);
  const [edditTitle, setEdditTitle] = useState<string>("");
  const [edditCompleted, setEdditCompleted] = useState<boolean>(false);
  // Filter
  const [all, setAll] = useState<"all" | "activ" | "complated">("all");
  const [serch, setSerch] = useState<string>("")


  useEffect(() => {
    axios.get("http://localhost:3002/posts")
      .then(res => {
        setPost(res.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      })
  }, [])



  // POST
  const Post = () => {
    if (!title.trim()) return;
    axios.post("http://localhost:3002/posts", {
      title,
      completed
    })

      .then(res => {
        setPost((prev) => [...prev, res.data])
        setTitle("")
        setCompleted(false)

      })

      .catch(() => {
        alert("Error adding task")
      })
  }

  const Dell = (id: number) => {
    axios.delete(`http://localhost:3002/posts/${id}`)
      .then(() => {
        setPost((prev) => prev.filter(d => d.id !== id))
      })

      .catch(() => {
        alert("Unable to delete")
      })
  }


  // PATCH
  const Eddit = (id: number) => {
    axios.patch(`http://localhost:3002/posts/${id}`, {
      title: edditTitle,
      completed: edditCompleted
    })

      .then(res => {
        setPost((prev) => prev.map(e => e.id === id ? res.data : e))
        setEdditID(null)
      })
      .catch(() => {
        alert("Error updating task")
      })
  }





  // Filter
  const filtred = useMemo(() => {
    if (!post) return [];

    return post
      .filter(item => {
        const newTitle = item.title ? item.title.toLowerCase() : ""
        return newTitle.includes(serch.toLowerCase())
      })
      .filter(item => {
        if (all === "activ") return !item.completed;
        if (all === "complated") return item.completed;
        return true
      })
      .sort((a, b) => Number(a.completed) - Number(b.completed))
  }, [post, serch, all])



  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100 flex justify-center items-center p-4">


      <div className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-[32px] p-6 md:p-8 shadow-2xl w-full max-w-md">


        <div className="flex flex-col gap-6 mb-8">

          <div className="flex items-center gap-1 px-3 py-1">
            <h1 className="text-2xl font-bold text-gray-800 tracking-wide uppercase text-center md:text-left text-shadow-sm text-shadow-blue-300">
              Daily Tasks
            </h1>

            <input
              type="text"
              placeholder="Serch..."
              value={serch}
              onChange={(e) => setSerch(e.target.value)}
              className="w-50 bg-white/70  outline-none py-2 px-6 shadow-md shadow-blue-300 rounded-full pr-16 text-gray-900 inset-shadow-sm inset-shadow-blue-300 placeholder:text-gray-400 focus:ring-3 focus:ring-blue-300 transition-all" />
          </div>
          
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Add a new task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white/70 border-none outline-none py-4 px-6 rounded-full pr-16 text-gray-700 placeholder:text-gray-400 focus:ring-3 focus:ring-blue-300 transition-all"
            />
            <button
              onClick={Post}
              className="absolute right-2 bg-gradient-to-tr from-blue-500 to-purple-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-105 active:scale-95 transition-transform"
            >
              <FaPlus />
            </button>
          </div>

          <div className="bg-white/99 gap-1 w-64 flex  rounded-3xl">
            {/* ALL */}
            <button onClick={() => setAll("all")}
              className="px-4 py-2 rounded-3xl w-20 focus:bg-gradient-to-tr from-blue-500 to-purple-500">All</button>

            {/* ACTIV */}
            <button onClick={() => setAll("activ")}
              className="px4 py-1 rounded-3xl w-20 focus:bg-gradient-to-tr from-blue-500 to-purple-500">Activ</button>

            {/* COMPLATED */}
            <button onClick={() => setAll("complated")}
              className="px4 py-1 rounded-3xl w-22 focus:bg-gradient-to-tr from-blue-500 to-purple-500">Complated</button>
          </div>

        </div>

        {/* MAP */}
        <ol className="space-y-3">
          {filtred.map((item) => (
            <div key={item.id}>
              {edditID === item.id ? (

                <div className="flex items-center gap-2 p-2 bg-white/80 rounded-2xl shadow-inner border border-blue-200">
                  <input
                    type="text"
                    value={edditTitle}
                    onChange={(e) => setEdditTitle(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-gray-700"
                  />
                  <div className="flex gap-1">
                    <button onClick={() => Eddit(item.id)} className="p-2 text-green-600 font-bold hover:bg-green-50 rounded-xl"><FaCheck /></button>
                    <button onClick={() => setEdditID(null)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl"><ImCross /></button>
                  </div>
                </div>
              ) : (



                <div className={`group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${item.completed ? 'bg-white/20 border-green-200/50' : 'bg-white/60 border-transparent hover:border-blue-300 shadow-sm hover:shadow-md'
                  }`}>



                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <button
                      onClick={() => {
                        axios.patch(`http://localhost:3002/posts/${item.id}`, { completed: !item.completed })
                          .then(res => setPost(prev => prev.map(p => p.id === item.id ? res.data : p)))
                      }}
                      className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${item.completed ? 'bg-green-500 border-green-500 shadow-lg shadow-green-200' : 'border-blue-400'
                        }`}
                    >
                      {item.completed && <span className="text-white text-[10px]">✓</span>}
                    </button>

                    <span className={`text-lg truncate transition-all ${item.completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'
                      }`}>
                      {item.title}
                    </span>
                  </div>


                  <div className="flex gap-1 ml-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => {
                        setEdditID(item.id);
                        setEdditTitle(item.title);
                        setEdditCompleted(item.completed);
                      }}
                      className="p-2 text-blue-500 hover:bg-blue-100/50 rounded-xl transition-colors"
                    >
                      <FaPencilAlt />
                    </button>
                    <button
                      onClick={() => Dell(item.id)}
                      className="p-2 text-red-500 hover:bg-red-100/50 rounded-xl transition-colors"
                    >
                      <FaTrashCan />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </ol>


        <div className="mt-8 pt-6 border-t border-white/20 flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium italic">
            {post.filter(p => !p.completed).length} tasks left
          </p>
          <div className="flex gap-2 text-xs font-bold uppercase tracking-tighter text-blue-500/60">
            Focus on your goals
          </div>
        </div>

      </div>
    </div>
  );


}

export default Todo



