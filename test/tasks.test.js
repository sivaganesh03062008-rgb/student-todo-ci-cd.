
import { test } from "node:test";
import assert from "node:assert/strict";

import {
    addTask,
    toggleTask,
    deleteTask,
    markAllCompleted
} from "../src/tasks.js";

// Test 1: Adding a task
test("should add a new task", () => {
    const tasks = [];

    const result = addTask(tasks, "Study Data Structures");

    assert.equal(result.length, 1);
    assert.equal(result[0].text, "Study Data Structures");
    assert.equal(result[0].completed, false);
});

// Test 2: Completing a task
test("should mark a task as completed", () => {
    const tasks = [
        { id: 1, text: "Study JavaScript", completed: false }
    ];

    const result = toggleTask(tasks, 1);

    assert.equal(result[0].completed, true);
});

// Test 3: Deleting a task
test("should delete a task", () => {
    const tasks = [
        { id: 1, text: "Task One", completed: false },
        { id: 2, text: "Task Two", completed: false }
    ];

    const result = deleteTask(tasks, 1);

    assert.equal(result.length, 1);
    assert.equal(result[0].id, 2);
});

// Test 4: Mark all tasks as completed
test("should mark all tasks as completed", () => {
    const tasks = [
        { id: 1, text: "Task One", completed: false },
        { id: 2, text: "Task Two", completed: false },
        { id: 3, text: "Task Three", completed: false }
    ];

    const result = markAllCompleted(tasks);

    assert.equal(
        result.every(task => task.completed === true),
        true
    );
});

// Test 5: Original tasks should not be modified
test("should preserve the original task array", () => {
    const tasks = [
        { id: 1, text: "Task One", completed: false }
    ];

    const result = toggleTask(tasks, 1);

    assert.equal(tasks[0].completed, false);
    assert.equal(result[0].completed, true);
});
