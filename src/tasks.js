
// Add a new task
function addTask(tasks, text) {
    const newTask = {
        id: Date.now() + Math.random(),
        text: text,
        completed: false
    };

    return [...tasks, newTask];
}

// Mark or unmark a task as completed
function toggleTask(tasks, id) {
    return tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });
}

// Delete a task
function deleteTask(tasks, id) {
    return tasks.filter(task => task.id !== id);
}

// Mark every task as completed
function markAllCompleted(tasks) {
    return tasks.map(task => ({
        ...task,
        completed: true
    }));
}

// Export functions so other files can use them
export {
    addTask,
    toggleTask,
    deleteTask,
    markAllCompleted
};
