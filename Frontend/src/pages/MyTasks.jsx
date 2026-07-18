import { getTasks } from '../../api/taskApi';
import { useData } from '../../hooks/useData';
import TaskItem from '../../components/tasks/TaskItem';
import Loader from '../../components/common/Loader';

const MyTasks = () => {
  
  const { data: tasks, loading, error } = useData(getTasks);

  if (loading) return <Loader />;
  
  if (error) return <div className="p-6 text-red-500">Error loading tasks: {error.message}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>
      <div className="space-y-3">
        {tasks && tasks.length > 0 ? (
          tasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))
        ) : (
          <p className="text-gray-500">No tasks found.</p>
        )}
      </div>
    </div>
  );
};

export default MyTasks;