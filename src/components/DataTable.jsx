import { getAllTasks } from "../store/Slices/taskSlice";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const DataTable = ({ tasks }) => {
    const dispatch = useDispatch();
    // Correct if slice name is 'task'
    const { task } = useSelector(state => state.task);


    useEffect(() => {
        dispatch(getAllTasks());
    }, [dispatch])
    console.log("tasks", task)
    return (
        <>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">Task Dashboard</h2>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
                    <thead className="bg-gray-100 text-gray-700 text-sm font-medium">
                        <tr>
                            <th className="py-3 px-4 text-left">Title</th>
                            <th className="py-3 px-4 text-left">Status</th>
                            <th className="py-3 px-4 text-left">Priority</th>
                            <th className="py-3 px-4 text-left">Due Date</th>
                            <th className="py-3 px-4 text-left">Assigned To</th>
                            <th className="py-3 px-4 text-left">Progress</th>
                            <th className="py-3 px-4 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700 text-sm">
                        {tasks.map((task) => (
                            <tr
                                key={task._id}
                                className="border-b last:border-b-0 hover:bg-gray-50 transition"
                            >
                                <td className="py-3 px-4 font-medium">{task.title}</td>

                                <td className="py-3 px-4">
                                    <span
                                        className={`px-2 py-1 rounded-full text-xs font-semibold ${task.status === "done"
                                            ? "bg-green-100 text-green-800"
                                            : task.status === "in-progress"
                                                ? "bg-yellow-100 text-yellow-800"
                                                : "bg-gray-100 text-gray-800"
                                            }`}
                                    >
                                        {task.status}
                                    </span>
                                </td>

                                <td className="py-3 px-4">
                                    <span
                                        className={`px-2 py-1 rounded-full text-xs font-semibold ${task.priority === "High"
                                            ? "bg-red-100 text-red-800"
                                            : task.priority === "Medium"
                                                ? "bg-yellow-100 text-yellow-800"
                                                : "bg-green-100 text-green-800"
                                            }`}
                                    >
                                        {task.priority}
                                    </span>
                                </td>

                                <td className="py-3 px-4">
                                    {new Date(task.dueDate).toLocaleDateString()}
                                </td>

                                <td className="py-3 px-4">
                                    {task.assignedTo?.name || "Unassigned"}
                                </td>

                                <td className="py-3 px-4 w-40">
                                    <div className="w-full bg-gray-200 h-2 rounded-full">
                                        <div
                                            className="h-2 rounded-full bg-blue-600"
                                            style={{ width: `${task.progress}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-xs text-gray-600">{task.progress}%</span>
                                </td>

                                <td className="py-3 px-4 flex gap-2">
                                    <button className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-800 transition text-sm">
                                        Edit
                                    </button>
                                    <button className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default DataTable;
