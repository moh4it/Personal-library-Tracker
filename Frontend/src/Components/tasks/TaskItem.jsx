const TaskItem = ({ task, onToggle }) => (
  <div className="flex items-center p-3 border-b border-gray-100">
    <input type="checkbox" checked={task.completed} onChange={onToggle} className="mr-3" />
    <span className={task.completed ? "line-through text-gray-400" : "text-gray-800"}>{task.title}</span>
  </div>
);
export default TaskItem;